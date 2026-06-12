require("dotenv").config();
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const path = require("path");

const fs = require("fs").promises;

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

const PORT = 4000;

// Connect to MongoDB
const MONGODB_URI = `mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PASS}@${process.env.MONGO_CLUSTER}/?retryWrites=true&w=majority`;
let db;

MongoClient.connect(MONGODB_URI)
  .then((client) => {
    db = client.db(process.env.MONGO_DB);
    console.log(" Connected to MongoDB:", process.env.MONGO_DB);
  })
  .catch((err) => console.error("Connection error:", err));

// ---------------- ROUTES ---------------- //

// GET all heroes
app.get("/superHeroes", async (req, res) => {
  try {
    const heroes = await db.collection("superHeroes").find().toArray();
    res.json(heroes);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET hero by ID
app.get("/superHeroes/:id", async (req, res) => {
  try {
    const hero = await db
      .collection("superHeroes")
      .findOne({ _id: new ObjectId(req.params.id) });
    res.json(hero);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST
app.post("/superHeroes", async (req, res) => {
  try {
    const result = await db.collection("superHeroes").insertOne(req.body);

    res.status(201).json({
      success: true,
      message: "Super Hero created successfully!",
      insertedId: result.insertedId,
      redirectTo: "/",
      data: { _id: result.insertedId, ...req.body },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PATCH
app.patch("/superHeroes/:id", async (req, res) => {
  try {
    const result = await db
      .collection("superHeroes")
      .updateOne({ _id: new ObjectId(req.params.id) }, { $set: req.body });

    res.json({ success: true, modifiedCount: result.modifiedCount });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE
app.delete("/superHeroes/:id", async (req, res) => {
  try {
    const result = await db
      .collection("superHeroes")
      .deleteOne({ _id: new ObjectId(req.params.id) });

    res.json({ success: true, deletedCount: result.deletedCount });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get("/", async (req, res) => {
  try {
    const heroes = await db.collection("superHeroes").find().toArray();
    res.render("viewHeroes", { heroes });
    
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: e.message });
  }
});

app.get("/form", async (req, res) => {
  res.render("addHeroes");
});

// ------------- SERVER LISTEN ------------- //
app.listen(PORT, () => {
  console.log(` App is listening on port ${PORT}`);
});
