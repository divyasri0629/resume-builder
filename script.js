// script.js

// --- Multi-step form navigation ---
const form = document.getElementById("resumeForm");
const preview = document.getElementById("preview");
const downloadBtn = document.getElementById("downloadBtn");

let currentStep = 1;
const totalSteps = 8;
showStep(currentStep);

function showStep(step) {
  document.querySelectorAll(".form-step").forEach(s => s.classList.remove("active"));
  document.querySelector(`.form-step[data-step="${step}"]`).classList.add("active");
}

document.querySelectorAll(".next-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (currentStep < totalSteps) {
      currentStep++;
      showStep(currentStep);
    }
  });
});

document.querySelectorAll(".prev-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (currentStep > 1) {
      currentStep--;
      showStep(currentStep);
    }
  });
});

// --- Dynamic Add Repeatable Sections ---
function addRepeatable(containerId, placeholder) {
  const container = document.getElementById(containerId);
  const div = document.createElement("div");
  div.classList.add("resume-section");
  div.contentEditable = true;
  div.innerText = placeholder;
  container.appendChild(div);
}

document.getElementById("addExperienceBtn").onclick = () => addRepeatable("experienceContainer","Job Title at Company");
document.getElementById("addEducationBtn").onclick = () => addRepeatable("educationContainer","Degree at School");
document.getElementById("addProjectBtn").onclick = () => addRepeatable("projectContainer","Project Name - Description");
document.getElementById("addAchievementBtn").onclick = () => addRepeatable("achievementContainer","Achievement / Award");
document.getElementById("addCertBtn").onclick = () => addRepeatable("certContainer","Certification Name");

// --- Generate Preview & Show Download Button ---
form.addEventListener("submit", e => {
  e.preventDefault();

  const name = form.name.value;
  const role = form.role.value;
  const email = form.email.value;
  const phone = form.phone.value;
  const linkedin = form.linkedin.value;
  const github = form.github.value;
  const hardSkills = form.hardSkills.value;
  const softSkills = form.softSkills.value;
  const skillLevel = form.skillLevel.value;
  const languages = form.languages.value;
  const hobbies = form.hobbies.value;

  // Helper function to get repeatable items
  function getItems(id) {
    return Array.from(document.getElementById(id).children)
      .map(item => item.innerText)
      .filter(val => val);
  }

  const experience = getItems("experienceContainer");
  const education = getItems("educationContainer");
  const projects = getItems("projectContainer");
  const achievements = getItems("achievementContainer");
  const certifications = getItems("certContainer");

  // Build HTML preview
  let html = `
    <h1>${name}</h1>
    <h3>${role}</h3>
    <p><strong>Email:</strong> ${email} | <strong>Phone:</strong> ${phone}</p>
    <p><strong>LinkedIn:</strong> ${linkedin} | <strong>GitHub:</strong> ${github}</p>
    <hr>
    <h2>Skills</h2>
    <p><strong>Hard:</strong> ${hardSkills}</p>
    <p><strong>Soft:</strong> ${softSkills}</p>
    <p><strong>Level:</strong> ${skillLevel}</p>
    <hr>
    <h2>Experience</h2>
    <ul>${experience.map(e => `<li>${e}</li>`).join("")}</ul>
    <hr>
    <h2>Education</h2>
    <ul>${education.map(e => `<li>${e}</li>`).join("")}</ul>
    <hr>
    <h2>Projects</h2>
    <ul>${projects.map(p => `<li>${p}</li>`).join("")}</ul>
    <hr>
    <h2>Achievements</h2>
    <ul>${achievements.map(a => `<li>${a}</li>`).join("")}</ul>
    <hr>
    <h2>Certifications</h2>
    <ul>${certifications.map(c => `<li>${c}</li>`).join("")}</ul>
    <hr>
    <h2>Languages & Hobbies</h2>
    <p>${languages}</p>
    <p>${hobbies}</p>
  `;

  preview.innerHTML = html;
  preview.style.display = "block";
  downloadBtn.style.display = "inline-block";
  preview.scrollIntoView({ behavior: "smooth" });
});

// --- Download PDF using jsPDF ---
// Generate PDF
downloadBtn.addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "pt", "a4");

  // Make a copy of preview content
  const clone = preview.cloneNode(true);
  clone.style.display = "block"; // ensure visible
  clone.style.width = "550px"; // fit A4 width
  clone.style.padding = "10px";
  clone.style.background = "#fff";

  // Append to body temporarily
  document.body.appendChild(clone);

  doc.html(clone, {
    callback: function (doc) {
      doc.save("Resume.pdf");
      document.body.removeChild(clone); // clean up
    },
    x: 20,
    y: 20,
    width: 550,
    html2canvas: { scale: 1, useCORS: true }
  });
});




