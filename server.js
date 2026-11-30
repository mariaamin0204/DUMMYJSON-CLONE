import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { connectDB } from "./db.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

const ALLOWED_RESOURCES = ["posts", "products", "users", "recipes"];
const ASSETS_DIR = path.join(__dirname, "assets");

const MOCK_EXTRA_RESOURCES = {
  carts: [
    { id: 1, totalProducts: 2, totalQuantity: 3, total: 149.97, userId: 1 }
  ],
  comments: [
    { id: 1, body: "This API response is super clean and fast!", postId: 1, user: { id: 1, username: "emilys" } }
  ],
  quotes: [
    { id: 1, quote: "Simplicity is the soul of efficiency.", author: "Austin Freeman" }
  ],
  todos: [
    { id: 1, todo: "Test paginated endpoints with limit and skip", completed: false, userId: 1 }
  ],
  image: [
    { id: 1, width: 600, height: 400, url: "/assets/placeholder-image.svg", format: "svg" }
  ],
  auth: [
    { id: 1, status: "ready", message: "Mock auth endpoint active", tokenType: "Bearer" }
  ]
};

// View engine & static files setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use("/assets", express.static(ASSETS_DIR));
app.use(express.json());

// Explicit SVG route for /assets/*.svg
app.get("/assets/:filename", (req, res) => {
  const safeName = path.basename(req.params.filename);
  const filePath = path.join(ASSETS_DIR, safeName);

  if (!safeName.endsWith(".svg") || !fs.existsSync(filePath)) {
    return res.status(404).send("Asset not found");
  }

  res.setHeader("Content-Type", "image/svg+xml");
  return res.sendFile(filePath);
});

// Server-rendered pages
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/docs", (req, res) => {
  res.render("docs");
});

app.get("/tools", (req, res) => {
  res.render("tools");
});

app.get("/tools/totp", (req, res) => {
  res.render("tools-totp");
});

app.get("/tools/custom", (req, res) => {
  res.render("tools-custom");
});

app.get("/tools/webhook", (req, res) => {
  res.render("tools-webhook");
});

// List endpoint with pagination (?limit=&skip=)
app.get("/api/:resource", async (req, res) => {
  const { resource } = req.params;
  const limit = Math.max(parseInt(req.query.limit, 10) || 10, 1);
  const skip = Math.max(parseInt(req.query.skip, 10) || 0, 0);

  if (ALLOWED_RESOURCES.includes(resource)) {
    try {
      const db = await connectDB();
      const collection = db.collection(resource);

      const total = await collection.countDocuments();
      const items = await collection
        .find({}, { projection: { _id: 0 } })
        .sort({ id: 1 })
        .skip(skip)
        .limit(limit)
        .toArray();

      return res.json({
        [resource]: items,
        total,
        skip,
        limit
      });
    } catch (error) {
      console.error(`Error fetching ${resource}:`, error);
      return res.status(500).json({ error: "Failed to fetch data" });
    }
  }

  const extraItems = MOCK_EXTRA_RESOURCES[resource] || [
    { id: 1, resource, message: `Sample response for ${resource}` }
  ];
  const sliced = extraItems.slice(skip, skip + limit);

  return res.json({
    [resource]: sliced,
    total: extraItems.length,
    skip,
    limit
  });
});

// Single item by numeric ID
app.get("/api/:resource/:id", async (req, res) => {
  const { resource, id } = req.params;
  const numericId = parseInt(id, 10);

  if (Number.isNaN(numericId)) {
    return res.status(400).json({ error: "Invalid ID format" });
  }

  if (ALLOWED_RESOURCES.includes(resource)) {
    try {
      const db = await connectDB();
      const item = await db
        .collection(resource)
        .findOne({ id: numericId }, { projection: { _id: 0 } });

      if (!item) {
        return res.json({ id: numericId, resource, status: "sample item" });
      }

      return res.json(item);
    } catch (error) {
      console.error(`Error fetching ${resource}/${id}:`, error);
      return res.status(500).json({ error: "Failed to fetch item" });
    }
  }

  const list = MOCK_EXTRA_RESOURCES[resource] || [{ id: numericId, resource }];
  const found = list.find((entry) => entry.id === numericId) || { ...list[0], id: numericId };
  return res.json(found);
});

// Start server locally
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});