const fs = require("fs");
const pdfParse = require("pdf-parse");
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

const SKILLS_DB = ["html","css","javascript","react","node","express","mongodb","git"];

// =======================
// ROUTES
// =======================
app.post("/extract-text", upload.single("resume"), async (req, res) => {
    const buffer = fs.readFileSync(req.file.path);
    const data = await pdfParse(buffer);
    res.json({ text: data.text });
});

app.post("/analyze-resume", (req, res) => {
    const text = req.body.text.toLowerCase();
    const skills = SKILLS_DB.filter(s => text.includes(s));

    res.json({
        skills,
        summary: `Candidate has experience with ${skills.join(", ")}`,
        questions: skills.map(s => `Explain your experience with ${s}`)
    });
});

app.post("/ats-score", (req, res) => {
    const text = req.body.text.toLowerCase();
    let score = 0;

    if (/@/.test(text)) score += 20;
    if (/\d{10}/.test(text)) score += 20;
    if (SKILLS_DB.some(s => text.includes(s))) score += 20;
    if (text.includes("experience")) score += 20;
    if (text.includes("education")) score += 20;

    res.json({
        score,
        suggestions: score < 100
            ? ["Add missing sections or keywords"]
            : ["Resume is ATS optimized"]
    });
});

app.post("/ai-feedback", (req, res) => {
    res.json({
        feedback: [
            "Use measurable achievements",
            "Add 2-3 real projects",
            "Tailor resume for each job"
        ]
    });
});

app.listen(PORT, () => {
    console.log("Server running on http://localhost:5000");
});
