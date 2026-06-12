const express = require("express");
const fs = require("fs");
const path = require("path");
const QRCode = require("qrcode");

const PORT = 5000;

const app = express();

const studentJSON = require("./students.json");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  return res.render("index", { students: studentJSON });
});

app.get("/qrcode/:qrid", async (req, res) => {
  const filePath = path.join(__dirname, `/qrcodes`, `${req.params.qrid}.png`);
  res.sendFile(filePath);
});

app.post("/genQR", async (req, res) => {
  const qrid = String(Date.now());
  QRCode.toFile(
    `${__dirname}/qrcodes/${qrid}.png`,
    req.body["url"],
    {
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
      width: 321,
    },
    (err) => {
      if (err) {
        console.error(err);

        return res.status(500).send({
          error: err,
        });
      }

      return res.status(201).send({ qrid });
    },
  );
});

app.post("/get-poster", async (req, res) => {
  try {
    const { name, url: urlToEncode } = req.body;

    // Generate QR code as base64 data URL and read SVG template in parallel
    const [qrDataUrl, svgTemplate] = await Promise.all([
      QRCode.toDataURL(urlToEncode, {
        color: { dark: "#000000", light: "#FFFFFF" },
        width: 321,
      }),
      fs.promises.readFile(
        path.join(__dirname, "public", "SVGs", "poster.svg"),
        "utf8",
      ),
    ]);

    // Replace placeholders with base64 embedded QR code
    const svgString = svgTemplate
      .replace("{{STUDENT_NAME}}", name)
      .replace("https://placehold.co/321x321", qrDataUrl);

    // Send SVG
    res.setHeader("Content-Type", "image/svg+xml");
    res.send(svgString);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log("App listening on http://localhost:" + PORT);
});

