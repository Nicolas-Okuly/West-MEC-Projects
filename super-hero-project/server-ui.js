const express = require("express");

const fs = require("fs").promises;
const path = require("path");
const app = express();

const heroDBPath = path.join(__dirname, "data", "db-heros.json");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

const PORT = 4000;

app.get("/", async (req, res) => {
    try {
        const data = await fs.readFile(heroDBPath, "utf-8");
        const heroes = await JSON.parse(data);

        res.render("viewHeroes", { heroes });
    } catch (e) {
        console.error(e);
        return res.status(500).json({ "message": e.message });
    }
});

app.get("/form", async (req, res) => {
    res.render("addHeroes");
});

app.listen(PORT, () => {
    console.log("Listening at http://localhost:" + PORT);
});