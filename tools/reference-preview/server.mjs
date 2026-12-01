// Serves reference/ with the preview runtime so the prototypes can be opened in a browser.
// node tools/reference-preview/server.mjs [port]
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const port = Number(process.argv[2] || 4400);

const blobs = {
  "1c39c55f40755958e8d7a9170a11793d": "site/src/assets/works/samsara/gallery-01.jpg",
  d24eac1171d0b68408747bf5a0c11aa1: "site/src/assets/works/samsara/cover.jpg",
  "660c7a19b39fa1923c3f3937167aa2cb": "site/src/assets/works/samsara/gallery-01.jpg",
  "034ce76ba3bc33c6ce1caea6b9ab9b32": "site/src/assets/works/samsara/gallery-02.jpg",
  e214e3c12f3baaab231a96a9788de49b: "site/src/assets/works/samsara/gallery-03.jpg",
  d2d129598648ae928828615ab32f9f87: "site/src/assets/works/samsara/models.jpg",
  "16e59e231786bbaff02fa9d789243669": "site/src/assets/works/shadowsoftime/cover.jpg",
  "992622389ba29371c8b3ff2bfb7fb0b3": "site/src/assets/works/timegrapher/cover.jpg",
  "68f0f042a78bd489f9e93f50abfb1ee6": "site/src/assets/works/tug/cover.jpg",
  "98ba85e0b85b1d41a89cc0491003956e": "site/src/assets/works/metapets/cover.jpg",
  "0c95db7f20120f98ba808aebf578fe53": "site/src/assets/works/areshadowbodieselectric/cover.jpg",
  "59ba72d064c5d96827ebbd9612b57382": "site/src/assets/about/headshot.jpg",
};

const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".gif": "image/gif", ".css": "text/css" };

createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let file;
  if (url.endsWith("/support.js")) file = join(root, "tools/reference-preview/support.js");
  else if (url.startsWith("/_blob/")) file = blobs[url.slice(7)] ? join(root, blobs[url.slice(7)]) : null;
  else file = join(root, "reference", normalize(url).replace(/^\/+/, ""));
  try {
    if (!file) throw new Error("missing");
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
}).listen(port, "127.0.0.1", () => console.log(`reference preview on http://127.0.0.1:${port}/`));
