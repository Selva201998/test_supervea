import { Resend } from "resend";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getBaseUrl } from "@/utils/helper";
import { render } from "@react-email/components";
import WaitlistConfirmation from "@/emails/WaitlistConfirmation";

const waitlistSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = waitlistSchema.parse(body);

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL || "noreply@supervea.com";

    if (!apiKey) {
      console.error("CRITICAL: RESEND_API_KEY is missing from .env.local");
      return NextResponse.json(
        { success: false, error: "Email service not configured." },
        { status: 500 },
      );
    }

    const resend = new Resend(apiKey);
    const signUpUrl = `${getBaseUrl()}/?modal=signup&source=email`;

    // 1. Insert into Supabase FIRST — before sending any email
    const { getSupabaseAdmin } = await import("@/lib/supabase/server");
    const supabaseAdmin = getSupabaseAdmin();

    const { error: dbError } = await supabaseAdmin.from("waitlist").insert([
      {
        name: validatedData.name,
        email: validatedData.email,
        company: validatedData.company || null,
        created_at: new Date().toISOString(),
      },
    ]);

    if (dbError) {
      // Duplicate email
      if (dbError.code === "23505") {
        return NextResponse.json(
          { success: false, error: "This email is already on the waitlist." },
          { status: 409 },
        );
      }

      // Any other DB error
      console.error("Database error:", dbError);
      return NextResponse.json(
        { success: false, error: "Failed to save your details. Please try again." },
        { status: 500 },
      );
    }

    // 2. Only send email if DB insert succeeded
   const emailHtml = await render(
  await WaitlistConfirmation({
    name: validatedData.name,
    signUpUrl,
  }),
);

    const result = await resend.emails.send({
      from: fromEmail,
     to: validatedData.email,
      subject: "Supervea Waitlist Confirmation",
      html: emailHtml,
    });

    if (result.error) {
      throw new Error(result.error.message);
    }

    return NextResponse.json(
      { success: true, message: "Success!" },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("Waitlist error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Server Error" },
      { status: 500 },
    );
  }
}