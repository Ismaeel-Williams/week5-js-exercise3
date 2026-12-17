// 1. FAKE DATABASE

let fakeDB = [
  {
    username: "admin",
    password: "admin",
  },
  {
    username: "user",
    password: "user",
  },
];

// 2. MODAL MANAGEMENT

// Select the error modal
let errorModal = document.querySelector(".modal");

// Hide modal when the page loads
if (errorModal) {
  errorModal.style.display = "none";
}

// Function to show the error modal
const showModal = () => {
  if (errorModal) {
    errorModal.style.display = "block";
  }
};

// Function to hide the error modal
const dismissModal = () => {
  if (errorModal) {
    errorModal.style.display = "none";
  }
};

// 3. LOGIN VALIDATION & AUTHENTICATION

// Select the login form
const loginForm = document.querySelector("#login-form");

// Listen for form submission
if (loginForm) {
  loginForm.addEventListener("submit", validateLogin);
}

function validateLogin(e) {
  // Prevent default form submission
  e.preventDefault();

  // Get username and password values
  let username = document.querySelector("#uname").value;
  let password = document.querySelector("#pwd").value;

  // Search for matching credentials in fakeDB
  let user = fakeDB.find(
    (user) => user.username === username && user.password === password,
  );

  // Check if a matching user was found
  if (user) {
    // Redirect to the main application
    window.location.href = "index.html";
  } else {
    // Display error modal
    showModal();
  }
}

// 4. SIDEBAR NAVIGATION TOGGLE

// Select sidebar elements
let toggleButton = document.querySelector(".btn-toggle-nav");
let sidebar = document.querySelector(".nav-sidebar");

// Select sidebar navigation list
let sidebarList = document.querySelector(".nav-sidebar ul");

// Select all sidebar text elements
let sidebarLinks = document.querySelectorAll(
  ".nav-sidebar ul li span, .nav-sidebar ul li a",
);

// Track sidebar state
let sidebarExpanded = false;

// Function to toggle the sidebar
function toggleNav() {
  // Reverse the current sidebar state
  sidebarExpanded = !sidebarExpanded;

  if (sidebarExpanded) {
    // Expand sidebar to 272px
    sidebar.style.width = "272px";

    // Rotate toggle button 90 degrees
    toggleButton.style.transform = "rotate(90deg)";

    // Make sidebar navigation visible
    sidebarList.style.visibility = "visible";

    // Fade in sidebar links
    sidebarLinks.forEach((link) => {
      link.style.opacity = "1";
    });
  } else {
    // Collapse sidebar to 50px
    sidebar.style.width = "50px";

    // Reset toggle button rotation
    toggleButton.style.transform = "rotate(0deg)";

    // Fade out sidebar links
    sidebarLinks.forEach((link) => {
      link.style.opacity = "0";
    });

    // Hide navigation after fade-out finishes
    setTimeout(() => {
      if (!sidebarExpanded) {
        sidebarList.style.visibility = "hidden";
      }
    }, 500);
  }
}
