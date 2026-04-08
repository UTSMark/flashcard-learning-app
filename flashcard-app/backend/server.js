import express from "express";
import cors from "cors";
import { MongoClient, ObjectId } from "mongodb";

const app = express();

app.use(cors());
app.use(express.json());

const uri =
  "mongodb+srv://markoyoung_db_user:Mongodbuts@cluster0.mep4yza.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri);
let flashcardsCollection;

// Connect to MongoDB
async function connectDB() {
  await client.connect();

  const database = client.db("flashcardApp");
  flashcardsCollection = database.collection("flashcards");

  // ✅ Ensure stock card always exists (idempotent)
  const existing = await flashcardsCollection.findOne({
    question: "What is a signifier?"
  });

  if (!existing) {
    await flashcardsCollection.insertOne({
      question: "What is a signifier?",
      answer:
        "A signifier is a signal or cue that tells users how and where to act upon an interface."
    });
    console.log("✅ Ensured stock flashcard exists");
  }

  console.log("✅ Connected to MongoDB Atlas");
}

// ✅ IMPORTANT: call after function is closed
connectDB();

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// READ flashcards
app.get("/flashcards", async (req, res) => {
  try {
    const cards = await flashcardsCollection.find().toArray();
    res.json(cards);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch flashcards" });
  }
});

// CREATE flashcard
app.post("/flashcards", async (req, res) => {
  const { question, answer } = req.body;

  if (!question || !answer) {
    return res.status(400).json({ message: "Question and answer required" });
  }

  try {
    const result = await flashcardsCollection.insertOne({ question, answer });
    res.status(201).json({
      _id: result.insertedId,
      question,
      answer
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to create flashcard" });
  }
});

// DELETE flashcard
app.delete("/flashcards/:id", async (req, res) => {
  const { id } = req.params;

  try {
    await flashcardsCollection.deleteOne({
      _id: new ObjectId(id)
    });
    res.json({ message: "Card deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete flashcard" });
  }
});

// UPDATE flashcard
app.put("/flashcards/:id", async (req, res) => {
  const { id } = req.params;
  const { question, answer } = req.body;

  try {
    await flashcardsCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { question, answer } }
    );

    const updatedCard = await flashcardsCollection.findOne({
      _id: new ObjectId(id)
    });

    res.json(updatedCard);
  } catch (err) {
    res.status(500).json({ message: "Failed to update flashcard" });
  }
});


// Start server
app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});