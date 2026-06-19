export async function POST(req: Request) {
    const formData = await req.formData();

    const to = formData.get("to");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const attachments = formData.getAll("attachments");

    console.log("TO:", to);
    console.log("SUBJECT:", subject);
    console.log("MESSAGE:", message);
    console.log("ATTACHMENTS:", attachments);

    return Response.json({
        success: true,
    });
}
