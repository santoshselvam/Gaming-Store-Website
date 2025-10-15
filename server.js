import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import db from "./db.js";
import fs from "fs";
import PDFDocument from "pdfkit";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// ✅ Fetch all games
app.get("/games", (req, res) => {
  db.query("SELECT * FROM games", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// ✅ Checkout & generate PDF
app.post("/buy", (req, res) => {
  const { name, email, games } = req.body;

  // Generate PDF
  const pdf = new PDFDocument();
  const filePath = `./pdfs/${Date.now()}_receipt.pdf`;
  pdf.pipe(fs.createWriteStream(filePath));

  pdf.fontSize(20).text("🎮 Game Store Receipt", { align: "center" });
  pdf.moveDown();
  pdf.fontSize(14).text(`Name: ${name}`);
  pdf.text(`Email: ${email}`);
  pdf.moveDown();

  pdf.text("Purchased Games:");
  games.forEach(g => {
    pdf.text(`- ${g.title} | Rs. ${g.price}`);
  });

  pdf.moveDown();
  const total = games.reduce((sum, g) => sum + g.price, 0);
  pdf.text(`Total: Rs. ${total}`, { align: "right" });

  pdf.end();

  res.json({ message: "Purchase successful!", pdfPath: filePath });
});

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));


