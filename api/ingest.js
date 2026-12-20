// Serverless ingest endpoint (optional). Persistence (Vercel KV / Postgres / Blob)
// is intentionally left unwired until the operator configures a store.
module.exports = (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: "POST only" });
    return;
  }
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    try {
      const parsed = JSON.parse(body || "{}");
      res.status(202).json({ ok: true, received: parsed.symbol || null });
    } catch {
      res.status(400).json({ error: "invalid JSON" });
    }
  });
};
