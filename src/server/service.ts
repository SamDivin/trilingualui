import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs";
import crypto from "node:crypto";
const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../web-export",
);
export async function createService() {
  const app = express();
  app.disable("x-powered-by");
  app.use((req, res, next) => {
    let hashes: string[] = [];
    const locale = req.path.split("/")[1],
      file = path.join(
        root,
        ["en", "rw", "fr"].includes(locale) ? locale : "",
        "index.html",
      );
    if (fs.existsSync(file))
      hashes = [
        ...fs
          .readFileSync(file, "utf8")
          .matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g),
      ]
        .filter((m) => m[1])
        .map(
          (m) =>
            "'sha256-" +
            crypto.createHash("sha256").update(m[1]).digest("base64") +
            "'",
        );
    res.set(
      "Content-Security-Policy",
      `default-src 'self';script-src 'self' ${hashes.join(" ")};style-src 'self' 'unsafe-inline';img-src 'self' data:;font-src 'self';connect-src 'self';frame-ancestors 'self';object-src 'none';base-uri 'self'`,
    );
    res.set("X-Content-Type-Options", "nosniff");
    next();
  });
  app.get("/api/health", (_req, res) =>
    res.json({
      service: "trilingualui",
      framework: "Next.js App Router + Tailwind CSS",
      locales: ["en", "rw", "fr"],
    }),
  );
  app.get("/:locale/", (req, res, next) => {
    if (!["en", "rw", "fr"].includes(req.params.locale)) return next();
    const file = path.join(root, req.params.locale, "index.html");
    if (!fs.existsSync(file)) return next();
    const html = fs
      .readFileSync(file, "utf8")
      .replace(/<html[^>]*>/, '<html lang="' + req.params.locale + '">');
    res.type("html").send(html);
  });
  app.use(express.static(root));
  app.use((_req, res) => res.status(404).send("Locale or page not found"));
  return { app, dispose: async () => {} };
}
