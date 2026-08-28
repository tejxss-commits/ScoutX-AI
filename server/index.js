
const express = require("express");

const cors = require("cors");

const { MongoClient, ObjectId } = require("mongodb");

const app = express(); 

const client = new MongoClient("mongodb://127.0.0.1:27017");

const db = client.db("ScoutX");

const playersCollection = db.collection("players");

app.use(cors());

const PORT = 5000;

app.get("/", (req,res) => {
    res.send("ScoutX AI Backend is running!");
});

    app.get("/api/players", async (req, res) => {
    try {
        const players = await playersCollection.find().toArray();

        res.json(players);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch players" });
    }
});

    app.get("/api/players/:id", async (req, res) => {
    try {
        const id = new ObjectId(req.params.id);

        const player = await playersCollection.findOne({ _id: id });

        if (!player) {
            return res.status(404).json({ message: "Player not found" });
        }

        res.json(player);
    } catch (error) {
        res.status(400).json({ message: "Invalid player ID" });
    }
});

 

async function startServer() {
    try {
        await client.connect();

        console.log("Connected to MongoDB");

        app.listen(PORT, () => {
            console.log(`ScoutX AI server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("MongoDB connection failed:", error);
    }
}

startServer();
