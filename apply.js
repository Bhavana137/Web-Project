document.getElementById("job-form").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form submission

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const skills = document.getElementById("skills").value;
    const jobCategory = document.getElementById("job").value;

    if (name && email && skills && jobCategory) {
        document.getElementById("success-message").style.display = "block";
        console.log("Application submitted:", { name, email, skills, jobCategory });
    } else {
        alert("Please fill out all fields before submitting.");
    }
});
