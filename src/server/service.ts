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
