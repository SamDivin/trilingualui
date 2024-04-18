import { createService } from "./service.js";
import express from "express";
const service = await createService();
const host = express();
host.get("/", (_req, res) => res.redirect("/apps/trilingualui/"));
host.use("/apps/trilingualui", service.app);
const server = host.listen(Number(process.env.PORT ?? 4028), "0.0.0.0", () =>
  console.log("trilingualui listening"),
);
process.once("SIGTERM", () => {
  server.close();
  void service.dispose();
});
