import { RequestHandler } from "express";
import { readJSON, writeJSON } from "../../utils/fileSystem";

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  status: "pending" | "processing" | "shipped" | "delivered";
  createdAt: string;
}

export const getOrders: RequestHandler = (req, res) => {
  try {
    const orders = readJSON<Order[]>("orders.json");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
};

export const getOrderById: RequestHandler = (req, res) => {
  try {
    const { id } = req.params;
    const orders = readJSON<Order[]>("orders.json");
    const order = orders.find((o) => o.id === id);

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch order" });
  }
};

export const createOrder: RequestHandler = (req, res) => {
  try {
    const { items, total, email, firstName, lastName, address, city, postalCode, country } =
      req.body;

    if (!items || !email || !firstName || !lastName) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const orders = readJSON<Order[]>("orders.json");
    const newOrder: Order = {
      id: `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      items,
      total,
      email,
      firstName,
      lastName,
      address,
      city,
      postalCode,
      country,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    orders.push(newOrder);
    writeJSON("orders.json", orders);

    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ error: "Failed to create order" });
  }
};
