
const express = require("express");

const cors = require("cors");

const app = express();

app.use(cors());

const PORT = 5000;

app.get("/", (req,res) => {
    res.send("ScoutX AI Backend is running!");
});

const players = [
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
    ]
app.get("/api/players", (req,res) => {
    res.json(players);
});

app.get("/api/players/:id", (req, res) => {
const id = Number(req.params.id);
const player = players.find(p => p.id === id);
if (!player) {

return res.status(404).json({ message: "Player not found" });

}
res.json(player);
});

app.listen(PORT, () => {
    console.log(`ScoutX AI server is running on http://localhost:${PORT}`);
});
