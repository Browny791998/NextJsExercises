import { open } from "node:fs/promises";
import { join } from "node:path";

// Streams a file from disk without loading it into memory.
// FileHandle.readableWebStream() returns a Web-compatible ReadableStream
// backed directly by the OS file descriptor — memory usage stays flat
// regardless of file size.
export async function GET() {
  const filePath = join(process.cwd(), "data", "sample.csv");

  const file = await open(filePath);
  const webStream = file.readableWebStream() as unknown as ReadableStream;

  return new Response(webStream, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": 'attachment; filename="sample.csv"',
    },
  });
}
