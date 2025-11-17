import { RequestHandler } from "express";
import { readJSON } from "../../utils/fileSystem";

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  stock: number;
}

export const getProducts: RequestHandler = (req, res) => {
  try {
    const products = readJSON<Product[]>("products.json");
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
};

export const getProductById: RequestHandler = (req, res) => {
  try {
    const { id } = req.params;
    const products = readJSON<Product[]>("products.json");
    const product = products.find((p) => p.id === parseInt(id));

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch product" });
  }
};
