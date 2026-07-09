# Streaming in Route Handlers

Route Handlers can stream raw HTTP responses using the **Web Streams API** — no React, no Suspense required. Useful for Server-Sent Events, AI token streaming, large file downloads, and any response where data should arrive progressively.

---

## Files Added

```
src/app/api/stream/
├── route.ts               ← Basic ReadableStream — 10 text chunks
├── sse/
│   └── route.ts           ← Server-Sent Events (text/event-stream)
├── download/
│   └── route.ts           ← Generated 50 000-row CSV via ReadableStream
└── file/
    └── route.ts           ← Stream a real file via FileHandle.readableWebStream()

data/
└── sample.csv             ← Sample file used by /api/stream/file

src/app/stream-routes/
└── page.tsx               ← Interactive demo page (client component)
```

---

## How Each Route Works

### 1. `GET /api/stream` — Basic chunk stream

```ts
const stream = new ReadableStream({
  async start(controller) {
    for (let i = 0; i < 10; i++) {
      controller.enqueue(encoder.encode(`Chunk ${i + 1}\n`));
      await new Promise<void>((r) => setTimeout(r, 300)); // 300ms gap
    }
    controller.close();
  },
});

return new Response(stream, {
  headers: { "Content-Type": "text/plain; charset=utf-8" },
});
```

`ReadableStream` has one key method on the `controller`:
- `controller.enqueue(chunk)` — push data to the client
- `controller.close()` — signal end of stream
- `controller.error(err)` — abort with an error

---

### 2. `GET /api/stream/sse` — Server-Sent Events

SSE is plain text over HTTP with a specific line format:

```
event: <name>\n
data: <string or JSON>\n
\n          ← blank line terminates the message
```

The browser's `EventSource` API parses this format automatically.

```ts
return new Response(stream, {
  headers: {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
  },
});
```

**Why SSE over WebSockets?**

| | SSE | WebSocket |
|-|-----|-----------|
| Direction | Server → Client only | Bidirectional |
| Transport | Plain HTTP | Upgraded connection |
| Auto-reconnect | ✓ built into EventSource | Manual |
| Complexity | Low | Higher |
| Use case | Progress, logs, AI tokens | Chat, games |

---

### 3. `GET /api/stream/download` — Generated CSV

Generates 50 000 rows without ever holding them all in memory:

```ts
const stream = new ReadableStream({
  async start(controller) {
    controller.enqueue(encoder.encode("id,name,city,score\n")); // header

    for (let i = 1; i <= 50_000; i++) {
      controller.enqueue(encoder.encode(`${i},User ${i},...\n`));

      // Yield every 5 000 rows — prevents starving other requests
      if (i % 5_000 === 0) await new Promise<void>((r) => setTimeout(r, 0));
    }
    controller.close();
  },
});
```

Memory usage is **constant** regardless of row count because each row is enqueued and sent before the next one is created.

---

### 4. `GET /api/stream/file` — FileHandle stream

```ts
import { open } from "node:fs/promises";
import { join } from "node:path";

const file = await open(join(process.cwd(), "data", "sample.csv"));

return new Response(file.readableWebStream() as unknown as ReadableStream, {
  headers: {
    "Content-Type": "text/csv",
    "Content-Disposition": 'attachment; filename="sample.csv"',
  },
});
```

`FileHandle.readableWebStream()` returns a Web-compatible `ReadableStream` backed by the OS file descriptor. The file is read chunk by chunk as the client consumes the stream — no `fs.readFile` that loads everything into a Buffer first.

> **Note:** Works only in the Node.js runtime (not Edge). Route Handlers default to Node.js, so no extra config is needed.

---

## How to Test

```bash
npm run dev
```

### Interactive demo page

```
http://localhost:3000/stream-routes
```

- **Basic chunk stream** — click "Start stream", watch 10 chunks arrive one by one in the terminal.
- **SSE** — click "Connect", watch named events and a progress bar fill up.
- **Downloads** — download buttons trigger streaming CSV responses.

---

### curl — basic stream

```bash
curl http://localhost:3000/api/stream
# Chunk 1 — 2026-06-30T10:00:00.000Z
# Chunk 2 — 2026-06-30T10:00:00.300Z
# ...
```

Each line arrives 300 ms after the previous one.

---

### curl — SSE

```bash
curl -N http://localhost:3000/api/stream/sse
# event: status
# data: {"message":"Job queued","progress":0}
#
# event: progress
# data: {"message":"Processing 1 / 4","progress":25}
# ...
```

The `-N` flag disables curl's output buffering so chunks appear as they arrive.

---

### curl — generated CSV (pipe to wc)

```bash
curl -s http://localhost:3000/api/stream/download | wc -l
# 50001  (header + 50 000 rows)
```

---

### curl — file stream

```bash
curl -s http://localhost:3000/api/stream/file
# id,product,category,price,stock,sku
# 1,Wireless Keyboard,Electronics,49.99,120,WK-001
# ...
```

---

### Browser DevTools — verify true streaming

1. Open **Network** tab.
2. Click any route that streams.
3. Select the request → **Response** or **Timing** tab.
4. You should see **TTFB** is near 0 ms and the response transfers over time rather than arriving all at once.

---

## Consuming a Stream on the Client

```tsx
"use client";

async function readStream(url: string) {
  const res = await fetch(url);
  const reader = res.body!.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    console.log(decoder.decode(value)); // each chunk as it arrives
  }
}
```

## Consuming SSE on the Client

```tsx
const es = new EventSource("/api/stream/sse");

es.addEventListener("progress", (e: MessageEvent) => {
  const { message, progress } = JSON.parse(e.data);
  console.log(message, progress);
});

es.addEventListener("done", () => es.close());
```

---

## Key Rules

1. **`controller.close()` is required** — without it the browser waits forever and the connection leaks.
2. **Yield periodically in long loops** (`await new Promise(r => setTimeout(r, 0))`) — keeps the event loop from starving other requests.
3. **SSE needs `Cache-Control: no-cache`** — otherwise proxies and CDNs buffer the entire response before forwarding it.
4. **`FileHandle` must be opened before returning the `Response`** — once the stream is handed to `Response`, the route function returns and you can't `await` anymore.
5. **`file.readableWebStream()` needs a cast** — Node.js and the Web Streams spec have subtly different `ReadableStream` types; `as unknown as ReadableStream` resolves the TypeScript incompatibility.
