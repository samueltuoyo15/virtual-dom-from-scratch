import { serve } from "bun";
import { readFile } from "fs/promises";

const indexHtmlFile = await readFile("./index.html", "utf-8");

serve({
  fetch(req) {
    return new Response(indexHtmlFile, {
      headers: {
        "Content-Type": "text/html",
        "Cache-Control": "no-cache",
        "X-Powered-By": "Bun",
      },
    });
  },
  port: 3000,
});
