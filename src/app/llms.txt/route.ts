export async function GET() {
  return new Response(
    `# Supervea

Supervea is an AI-powered customer engagement platform.

## Website
https://supervea.com

## Features
- AI Email Assistant
- Calendar Management
- Workflow Automation
`,
    {
      headers: {
        "Content-Type": "text/plain",
      },
    },
  );
}
