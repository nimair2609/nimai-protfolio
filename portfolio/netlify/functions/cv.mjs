import { getStore } from "@netlify/blobs";
import { timingSafeEqual } from "node:crypto";

const MAX_BYTES = 4 * 1024 * 1024; // 4 MB (Netlify Functions accept about 6 MB per request)
const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

function passwordOk(req) {
  const expected = process.env.ADMIN_PASSWORD || "";
  const given = req.headers.get("x-admin-password") || "";
  if (!expected || expected.length < 8) return false; // refuse to work without a real password
  const a = Buffer.from(given), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export default async (req) => {
  const store = getStore("cv");
  const url = new URL(req.url);

  if (req.method === "GET") {
    const entry = await store.getWithMetadata("current", { type: "arrayBuffer" });
    if (url.searchParams.get("status")) {
      return json({ exists: !!entry, updated: entry?.metadata?.updated || null });
    }
    if (!entry) return json({ error: "No CV has been uploaded yet." }, 404);
    return new Response(entry.data, {
      headers: {
        "content-type": "application/pdf",
        "content-disposition": 'attachment; filename="Nimai_Roul_CV.pdf"',
        "cache-control": "no-store",
      },
    });
  }

  if (!passwordOk(req)) {
    await new Promise((r) => setTimeout(r, 800));
    return json({ error: "Wrong password, or ADMIN_PASSWORD is not set on Netlify." }, 401);
  }

  if (req.method === "POST") {
    const buf = await req.arrayBuffer();
    if (buf.byteLength === 0) return json({ error: "Empty file." }, 400);
    if (buf.byteLength > MAX_BYTES) return json({ error: "File is larger than 4 MB." }, 413);
    const head = new TextDecoder().decode(new Uint8Array(buf.slice(0, 5)));
    if (head !== "%PDF-") return json({ error: "Only PDF files are accepted." }, 415);
    await store.set("current", buf, { metadata: { updated: new Date().toISOString() } });
    return json({ ok: true });
  }

  if (req.method === "DELETE") {
    await store.delete("current");
    return json({ ok: true });
  }

  return json({ error: "Method not allowed." }, 405);
};

export const config = { path: "/api/cv" };
