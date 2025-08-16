const jobData = [
    { id: 1, title: "Frontend Developer", skills: ["React", "JavaScript", "CSS", "HTML"], company: "Tech Corp" },
    { id: 2, title: "Backend Developer", skills: ["Node.js", "Express", "MongoDB", "JavaScript"], company: "Data Systems" },
    { id: 3, title: "Full Stack Developer", skills: ["React", "Node.js", "Express", "MongoDB"], company: "InnovateX" }
];

const skillSuggestions = ["React", "JavaScript", "CSS", "HTML", "Node.js", "Express", "MongoDB", "Python"];

const skillInput = document.getElementById("skillInput");
const suggestionsBox = document.getElementById("suggestions");
const selectedSkillsContainer = document.getElementById("selectedSkills");
const jobList = document.getElementById("jobList");

let selectedSkills = [];

skillInput.addEventListener("input", function() {
    const query = this.value.toLowerCase();
    suggestionsBox.innerHTML = "";

    if (query.length === 0) {
        suggestionsBox.style.display = "none";
        return;
    }

    const filteredSuggestions = skillSuggestions.filter(skill => skill.toLowerCase().includes(query));

    filteredSuggestions.forEach(skill => {
        const div = document.createElement("div");
        div.textContent = skill;
        div.onclick = () => addSkill(skill);
        suggestionsBox.appendChild(div);
    });

    suggestionsBox.style.display = filteredSuggestions.length ? "block" : "none";
});

function addSkill(skill) {
    if (!selectedSkills.includes(skill)) {
        selectedSkills.push(skill);
        updateSelectedSkills();
        updateJobList();
    }
    skillInput.value = "";
    suggestionsBox.style.display = "none";
}

function updateSelectedSkills() {
    selectedSkillsContainer.innerHTML = "";
    selectedSkills.forEach(skill => {
        const span = document.createElement("span");
        span.textContent = skill + " ✖";
        span.className = "skill-tag";
        span.onclick = () => removeSkill(skill);
        selectedSkillsContainer.appendChild(span);
    });
}

function removeSkill(skill) {
    selectedSkills = selectedSkills.filter(s => s !== skill);
    updateSelectedSkills();
    updateJobList();
}

function updateJobList() {
    jobList.innerHTML = "";
    if (selectedSkills.length === 0) return;

    let filteredJobs = jobData.map(job => {
        const matchedSkills = job.skills.filter(skill => selectedSkills.includes(skill));
        const matchPercentage = (matchedSkills.length / job.skills.length) * 100;
        return { ...job, matchPercentage, isTopMatch: matchPercentage >= 80 };
    }).filter(job => job.matchPercentage > 0)
      .sort((a, b) => b.matchPercentage - a.matchPercentage);

    filteredJobs.forEach(job => {
        const jobDiv = document.createElement("div");
        jobDiv.className = "job";
        if (job.isTopMatch) jobDiv.classList.add("top-match");
        
        jobDiv.innerHTML = `
            <h2>${job.title}</h2>
            <p>${job.company}</p>
            <p>Match: ${job.matchPercentage.toFixed(0)}%</p>
            ${job.isTopMatch ? "<strong>⭐ Top Match</strong>" : ""}
        `;

        jobList.appendChild(jobDiv);
    });
}