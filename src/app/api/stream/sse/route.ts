// Server-Sent Events (SSE) — each message follows the format:
//   event: <name>\n
//   data: <json>\n
//   \n

type SseEvent = {
  event: "status" | "progress" | "done" | "error";
  data: { message: string; progress: number };
};

const EVENTS: SseEvent[] = [
  { event: "status",   data: { message: "Job queued",        progress: 0  } },
  { event: "progress", data: { message: "Processing 1 / 4",  progress: 25 } },
  { event: "progress", data: { message: "Processing 2 / 4",  progress: 50 } },
  { event: "progress", data: { message: "Processing 3 / 4",  progress: 75 } },
  { event: "progress", data: { message: "Processing 4 / 4",  progress: 95 } },
  { event: "done",     data: { message: "Job complete",       progress: 100 } },
];

export async function GET() {
  const encoder = new TextEncoder();

  function encode(e: SseEvent): Uint8Array {
    return encoder.encode(
      `event: ${e.event}\ndata: ${JSON.stringify(e.data)}\n\n`,
    );
  }

  const stream = new ReadableStream({
    async start(controller) {
      for (const event of EVENTS) {
        controller.enqueue(encode(event));
        await new Promise<void>((r) => setTimeout(r, 600));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
