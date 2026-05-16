import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo.js";
import {
  getLeads,
  getLead,
  createLead,
  updateLead,
  updateLeadStatus,
  deleteLead,
} from "./routes/leads.js";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Leads API routes
  app.get("/api/leads", getLeads);
  app.get("/api/leads/:id", getLead);
  app.post("/api/leads", createLead);
  app.put("/api/leads/:id", updateLead);
  app.patch("/api/leads/:id", updateLeadStatus);
  app.delete("/api/leads/:id", deleteLead);

  return app;
}
