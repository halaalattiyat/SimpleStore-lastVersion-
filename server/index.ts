import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { getProducts, getProductById } from "./routes/api/products";
import { getOrders, getOrderById, createOrder } from "./routes/api/orders";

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

  // Products API
  app.get("/api/products", getProducts);
  app.get("/api/products/:id", getProductById);

  // Orders API
  app.get("/api/orders", getOrders);
  app.get("/api/orders/:id", getOrderById);
  app.post("/api/orders", createOrder);

  return app;
}
