import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    await storage.createProduct({
      name: "Classic White T-Shirt",
      description: "A premium cotton white t-shirt, perfect for everyday wear.",
      price: 2500, // $25.00
      imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
      category: "Men",
    });
    await storage.createProduct({
      name: "Denim Jacket",
      description: "A classic fit denim jacket with a vintage wash.",
      price: 8900,
      imageUrl: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800&q=80",
      category: "Men",
    });
    await storage.createProduct({
      name: "Floral Summer Dress",
      description: "A lightweight floral dress for sunny days.",
      price: 5500,
      imageUrl: "https://images.unsplash.com/photo-1515347619362-747d8eb22a86?w=800&q=80",
      category: "Women",
    });
    await storage.createProduct({
      name: "High-Waisted Jeans",
      description: "Comfortable high-waisted jeans with a straight leg.",
      price: 6500,
      imageUrl: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80",
      category: "Women",
    });
    await storage.createProduct({
      name: "Leather Crossbody Bag",
      description: "A genuine leather bag for all your essentials.",
      price: 12000,
      imageUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
      category: "Accessories",
    });
    await storage.createProduct({
      name: "Minimalist Watch",
      description: "A sleek watch with a black leather strap and simple dial.",
      price: 15000,
      imageUrl: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
      category: "Accessories",
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Call seed at startup
  seedDatabase().catch(console.error);

  app.get(api.products.list.path, async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json(products);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get(api.products.get.path, async (req, res) => {
    try {
      const product = await storage.getProduct(Number(req.params.id));
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.post(api.orders.checkout.path, async (req, res) => {
    try {
      const input = api.orders.checkout.input.parse(req.body);
      
      // Calculate total
      let total = 0;
      const orderItems = [];
      
      for (const item of input.items) {
        const product = await storage.getProduct(item.productId);
        if (!product) {
          return res.status(400).json({ message: `Product ${item.productId} not found` });
        }
        total += product.price * item.quantity;
        orderItems.push({
          productId: product.id,
          quantity: item.quantity,
          price: product.price,
        });
      }

      const order = await storage.createOrder({ total, status: "completed" }, orderItems);
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("Checkout error:", err);
      res.status(500).json({ message: "Failed to process checkout" });
    }
  });

  return httpServer;
}
