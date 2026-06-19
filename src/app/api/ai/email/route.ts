import { NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: Request) {
    const { message } = await req.json();

    // If no API key → return mock response
    if (!process.env.OPENAI_API_KEY) {
        return NextResponse.json({
            block: {
                type: "email",
                data: {
                    to: "",
                    subject: "Mock Email Subject",
                    body: `Dear Team,

This is a simulated email generated during local development.

User prompt:
"${message}"

Best regards,
Supervea AI`,
                },
            },
        });
    }

    try {
        const client = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });

        const completion = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content: "Generate professional email content.",
                },
                {
                    role: "user",
                    content: message,
                },
            ],
        });

        const content = completion.choices[0].message.content ?? "";

        return NextResponse.json({
            block: {
                type: "email",
                data: {
                    to: "",
                    subject: "Generated Email",
                    body: content,
                },
            },
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json({ error: "Email generation failed" }, { status: 500 });
    }
}
