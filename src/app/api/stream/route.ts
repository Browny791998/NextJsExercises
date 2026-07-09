export async function GET() {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 0; i < 10; i++) {
        const timestamp = new Date().toISOString();
        controller.enqueue(
          encoder.encode(`Chunk ${i + 1} — ${timestamp}\n`),
        );
        await new Promise<void>((resolve) => setTimeout(resolve, 300));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
