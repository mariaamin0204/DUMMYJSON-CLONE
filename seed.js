import { connectDB } from "./db.js";

const mockData = {
  posts: [
    { id: 1, title: "His mother had always taught him", body: "His mother had always taught him not to ever think of himself as better than others.", tags: ["history", "american", "crime"], views: 305 },
    { id: 2, title: "He was an expert but not in a discipline", body: "He was an expert but not in a discipline that anyone could fully appreciate.", tags: ["french", "fiction", "english"], views: 294 },
    { id: 3, title: "Dave watched as the forest burned up", body: "Dave watched as the forest burned up on the hill, only a few miles from her house.", tags: ["magical", "history", "french"], views: 1423 },
    { id: 4, title: "All he wanted was a candy bar", body: "All he wanted was a candy bar. It didn't seem like a much to ask.", tags: ["mystery", "english", "american"], views: 2317 },
    { id: 5, title: "Hopes and dreams were dashed that day", body: "Hopes and dreams were dashed that day. It should have been expected, but it still came as a shock.", tags: ["crime", "english"], views: 105 },
    { id: 6, title: "Love is more than a feeling", body: "Love is more than a feeling, it is an active choice every single day.", tags: ["life", "love"], views: 890 }
  ],
  products: [
    { id: 1, title: "Essence Mascara Lash Princess", category: "beauty", price: 9.99, rating: 2.56, stock: 99 },
    { id: 2, title: "Eyeshadow Palette with Mirror", category: "beauty", price: 19.99, rating: 2.86, stock: 34 },
    { id: 3, title: "Powder Canister", category: "beauty", price: 14.99, rating: 4.64, stock: 89 },
    { id: 4, title: "Red Lipstick", category: "beauty", price: 12.99, rating: 4.36, stock: 91 },
    { id: 5, title: "Red Nail Polish", category: "beauty", price: 8.99, rating: 4.32, stock: 79 },
    { id: 6, title: "Calvin Klein CK One", category: "fragrances", price: 49.99, rating: 4.37, stock: 29 }
  ],
  users: [
    { id: 1, firstName: "Emily", lastName: "Johnson", age: 28, email: "emily.johnson@x.dummyjson.com", role: "admin" },
    { id: 2, firstName: "Michael", lastName: "Williams", age: 35, email: "michael.williams@x.dummyjson.com", role: "moderator" },
    { id: 3, firstName: "Sophia", lastName: "Brown", age: 42, email: "sophia.brown@x.dummyjson.com", role: "user" },
    { id: 4, firstName: "James", lastName: "Davis", age: 45, email: "james.davis@x.dummyjson.com", role: "user" },
    { id: 5, firstName: "Emma", lastName: "Miller", age: 30, email: "emma.miller@x.dummyjson.com", role: "user" },
    { id: 6, firstName: "Olivia", lastName: "Wilson", age: 22, email: "olivia.wilson@x.dummyjson.com", role: "user" }
  ],
  recipes: [
    { id: 1, name: "Classic Margherita Pizza", cuisine: "Italian", prepTimeMinutes: 20, cookTimeMinutes: 15, difficulty: "Easy" },
    { id: 2, name: "Vegetarian Chickpea Curry", cuisine: "Indian", prepTimeMinutes: 15, cookTimeMinutes: 25, difficulty: "Easy" },
    { id: 3, name: "Beef Tacos al Pastor", cuisine: "Mexican", prepTimeMinutes: 25, cookTimeMinutes: 15, difficulty: "Medium" },
    { id: 4, name: "Chicken Biryani", cuisine: "Pakistani", prepTimeMinutes: 30, cookTimeMinutes: 45, difficulty: "Medium" },
    { id: 5, name: "Garlic Butter Salmon", cuisine: "Mediterranean", prepTimeMinutes: 10, cookTimeMinutes: 12, difficulty: "Easy" },
    { id: 6, name: "Vegetable Stir Fry Noodles", cuisine: "Asian", prepTimeMinutes: 15, cookTimeMinutes: 10, difficulty: "Easy" }
  ]
};

async function seedDatabase() {
  try {
    const db = await connectDB();

    for (const [collectionName, items] of Object.entries(mockData)) {
      const collection = db.collection(collectionName);
      await collection.deleteMany({});
      await collection.insertMany(items);
      console.log(`Seeded ${items.length} documents into "${collectionName}"`);
    }

    console.log("Database seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();