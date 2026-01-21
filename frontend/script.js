const uploadBtn = document.getElementById("uploadBtn");
const resumeInput = document.getElementById("resumeInput");
const resumeText = document.getElementById("resumeText");
const analyzeBtn = document.getElementById("analyzeBtn");
const atsBtn = document.getElementById("atsBtn");
const aiBtn = document.getElementById("aiBtn");

let ORIGINAL_RESUME_TEXT = "";

uploadBtn.onclick = () => resumeInput.click();

// =======================
// UPLOAD RESUME
// =======================
resumeInput.onchange = async () => {
    const file = resumeInput.files[0];
    if (!file) return;

    resumeText.textContent = "Extracting resume text... ⏳";

    const formData = new FormData();
    formData.append("resume", file);

    const res = await fetch("/extract-text", {
        method: "POST",
        body: formData
    });

    const data = await res.json();
    ORIGINAL_RESUME_TEXT = data.text;

    resumeText.textContent = ORIGINAL_RESUME_TEXT;
};

// =======================
// ANALYZE RESUME
// =======================
analyzeBtn.onclick = async () => {
    if (!ORIGINAL_RESUME_TEXT) {
        alert("Upload resume first");
        return;
    }

    resumeText.textContent = "Analyzing resume... ⏳";

    const res = await fetch("/analyze-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ORIGINAL_RESUME_TEXT })
    });

    const data = await res.json();

    resumeText.textContent =
        "SKILLS:\n" + data.skills.join(", ") +
        "\n\nSUMMARY:\n" + data.summary +
        "\n\nINTERVIEW QUESTIONS:\n- " + data.questions.join("\n- ");
};

// =======================
// ATS SCORE
// =======================
atsBtn.onclick = async () => {
    if (!ORIGINAL_RESUME_TEXT) {
        alert("Upload resume first");
        return;
    }

    resumeText.textContent = "Calculating ATS score... ⏳";

    const res = await fetch("/ats-score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ORIGINAL_RESUME_TEXT })
    });

    const data = await res.json();

    document.getElementById("scoreBar").style.width = data.score + "%";

    resumeText.textContent =
        `ATS SCORE: ${data.score}/100\n\n` +
        "SUGGESTIONS:\n- " + data.suggestions.join("\n- ");
};

// =======================
// AI FEEDBACK
// =======================
aiBtn.onclick = async () => {
    if (!ORIGINAL_RESUME_TEXT) {
        alert("Upload resume first");
        return;
    }

    resumeText.textContent = "Generating AI feedback... ⏳";

    const res = await fetch("/ai-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ORIGINAL_RESUME_TEXT })
    });

    const data = await res.json();

    resumeText.textContent =
        "AI FEEDBACK:\n- " + data.feedback.join("\n- ");
};
