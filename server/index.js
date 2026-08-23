
const express = require("express");

const cors = require("cors");

const app = express();

app.use(cors());

const PORT = 5000;

app.get("/", (req,res) => {
    res.send("ScoutX AI Backend is running!");
});

app.get("/api/players", (req,res) => {
    res.json([
        {
            id : 1,
            name : "Lionel Messi",
            position : "RW",
            club : "Barcelona"
        },

        {
            id : 2,
            name : "Neymar Junior",
            position : "LW",
            club : "Barcelona"
        },

        {
            id : 3,
            name : "Luiz Suarez",
            position : "ST",
            club : "Barcelona"
        }
    ]);
});

app.listen(PORT, () => {
    console.log(`ScoutX AI server is running on http://localhost:${PORT}`);
});
