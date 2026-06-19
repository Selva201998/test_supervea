import { render } from "@react-email/components";
import { google } from "googleapis";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import WaitlistConfirmation from "@/emails/WaitlistConfirmation";
import { getBaseUrl } from "@/utils/helper";

const waitlistSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
    company: z.string().optional(),
});

let cachedAuth: any = null;

function getSheetsAuth() {
    if (cachedAuth) {
        return cachedAuth;
    }
    const credentialsJson = process.env.GOOGLE_SHEETS_SERVICE_ACCOUNT_KEY;
    if (!credentialsJson) {
        throw new Error("GOOGLE_SHEETS_SERVICE_ACCOUNT_KEY is not defined");
    }
    const credentials = JSON.parse(credentialsJson);
    cachedAuth = new google.auth.GoogleAuth({
        credentials,
        scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    return cachedAuth;
}

async function emailExistsInSheet(email: string, sheetId: string): Promise<boolean> {
    const sheets = google.sheets({ version: "v4", auth: getSheetsAuth() });
    try {
        // Try to read from a specific range instead of entire column
        const res = await sheets.spreadsheets.values.get({
            spreadsheetId: sheetId,
            range: "A2:D1000", // Read first 1000 rows (excluding header)
        });
        const rows = res.data.values ?? [];
        // Email is in column B (index 1)
        return rows.some((row) => row[1] === email);
    } catch (error: any) {
        console.error("Error checking email in sheet:", error.message);
        // If range error, try without sheet name
        try {
            const res = await sheets.spreadsheets.values.get({
                spreadsheetId: sheetId,
                range: "A:D", // Try just column letters
            });
            const rows = res.data.values ?? [];
            return rows.some((row) => row[1] === email);
        } catch (fallbackError) {
            console.error("Fallback email check failed:", fallbackError);
            return false;
        }
    }
}

async function appendToSheet(values: string[], sheetId: string) {
    const sheets = google.sheets({ version: "v4", auth: getSheetsAuth() });
    try {
        await sheets.spreadsheets.values.append({
            spreadsheetId: sheetId,
            range: "A:D", // Use simpler range without sheet name
            valueInputOption: "RAW",
            requestBody: { values: [values] },
        });
    } catch (error: any) {
        console.error("Error appending to sheet:", error.message);
        throw new Error(`Failed to save to sheet: ${error.message}`);
    }
}

export async function POST(request: Request) {
    // ── Env guard — fails loudly if anything is missing ──────────
    const SHEET_ID = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;

    // if (!SHEET_ID) {
    //   console.error("❌ Missing Google env vars:", {
    //     SHEET_ID: SHEET_ID ?? "MISSING",
    //   });
    //   return NextResponse.json(
    //     { success: false, error: "Server misconfiguration." },
    //     { status: 500 },
    //   );
    // }
    // ─────────────────────────────────────────────────────────────

    try {
        const body = await request.json();
        const validatedData = waitlistSchema.parse(body);

        const apiKey = process.env.RESEND_API_KEY;
        const fromEmail = process.env.RESEND_FROM_EMAIL || "noreply@supervea.com";

        if (!apiKey) {
            console.error("CRITICAL: RESEND_API_KEY is missing");
            return NextResponse.json({ success: false, error: "Email service not configured." }, { status: 500 });
        }

        // 1. Check duplicate
        const isDuplicate = await emailExistsInSheet(validatedData.email, SHEET_ID!);
        if (isDuplicate) {
            return NextResponse.json(
                { success: false, error: "This email is already on the waitlist." },
                { status: 409 }
            );
        }

        // 2. Append to sheet
        await appendToSheet(
            [validatedData.name, validatedData.email, validatedData.company || "", new Date().toISOString()],
            SHEET_ID!
        );

        // 3. Send confirmation email
        const resend = new Resend(apiKey);
        const signUpUrl = `${getBaseUrl()}/?modal=signup&source=email`;
        const emailHtml = await render(await WaitlistConfirmation({ name: validatedData.name, signUpUrl }));

        const result = await resend.emails.send({
            from: fromEmail,
            to: validatedData.email,
            subject: "Supervea Waitlist Confirmation",
            html: emailHtml,
        });

        if (result.error) {
            throw new Error(result.error.message);
        }

        return NextResponse.json({ success: true, message: "Success!" }, { status: 200 });
    } catch (error: any) {
        console.error("Waitlist error:", error);
        return NextResponse.json({ success: false, error: error.message || "Server Error" }, { status: 500 });
    }
}
