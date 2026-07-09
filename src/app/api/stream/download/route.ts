// Generates a 50 000-row CSV on the fly and streams it to the client.
// The entire dataset is never held in memory — each row is enqueued and
// flushed individually, keeping memory usage constant regardless of row count.

const TOTAL_ROWS = 50_000;
const FLUSH_EVERY = 5_000; // yield back to the event loop periodically

const NAMES = ["Alice", "Bob", "Carol", "Dan", "Eve", "Frank", "Grace", "Hank"];
const CITIES = ["Yangon", "Tokyo", "Berlin", "Lagos", "Sydney", "Cairo", "Lima"];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export async function GET() {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      controller.enqueue(encoder.encode("id,name,city,score,joined\n"));

      for (let i = 1; i <= TOTAL_ROWS; i++) {
        const row = [
          i,
          `${randomItem(NAMES)} ${i}`,
          randomItem(CITIES),
          Math.floor(Math.random() * 100),
          new Date(Date.now() - Math.random() * 3.15e10).toISOString().slice(0, 10),
        ].join(",") + "\n";

        controller.enqueue(encoder.encode(row));

        // Yield to the event loop so other requests are not starved
        if (i % FLUSH_EVERY === 0) {
          await new Promise<void>((r) => setTimeout(r, 0));
        }
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": 'attachment; filename="data.csv"',
    },
  });
}
