const express = require("express");
const cors = require("cors");
const fs = require("fs-extra");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// AI-like achievement suggestions
//const { getAchievementSuggestions } = require("./utils/achievements");

// Generate resume content with optional AI suggestions
function generateResumeContent({ name, role, skills, experience }) {
  const suggestions = getAchievementSuggestions(experience);
  return `
    <div class="resume-section">
      <h1>${name}</h1>
      <h3>${role}</h3>
      <h4>Skills:</h4>
      <p>${skills}</p>
      <h4>Experience:</h4>
      <p>${experience}</p>
      <h4>Achievements:</h4>
      <ul>${suggestions.map(s => `<li>${s}</li>`).join("")}</ul>
    </div>
  `;
}

// Generate resume endpoint
app.post("/generate-resume", async (req, res) => {
  try {
    const { name, role, skills, experience, template } = req.body;
    const resumeContent = generateResumeContent({ name, role, skills, experience });
    const templateHTML = await fs.readFile(`templates/${template}.html`, "utf8");
    const finalHTML = templateHTML.replace("{{content}}", resumeContent);
    res.json({ resumeHTML: finalHTML });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error generating resume");
  }
});

// Save resume for export or sharing
app.post("/save-resume", async (req, res) => {
  try {
    const { html } = req.body;
    const filename = `resume_${uuidv4()}.html`;
    const filepath = path.join(__dirname, "public", "exports", filename);
    await fs.outputFile(filepath, html);
    res.json({ url: `/exports/${filename}` });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error saving resume");
  }
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
