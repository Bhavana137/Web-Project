// Function to handle Signup
function signup() {
    // Handle click event on "Sign Up" link
    document.getElementById('signupLink').addEventListener('click', function(event) 
    {
        event.preventDefault(); // Prevent default link behavior
        window.location.href = 'signup.html'; // Navigate to the sign-up page
    });

}

// Function to handle Login
function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const userData = localStorage.getItem(email);

    alert("Login successful!");
    window.location.href = "job.html"; // Redirect to job board page
}

// Toggle between Login and Signup forms
function toggleSignup() {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    if (loginForm.style.display === "none") {
        loginForm.style.display = "block";
        signupForm.style.display = "none";
    } else {
        loginForm.style.display = "none";
        signupForm.style.display = "block";
    }
}
