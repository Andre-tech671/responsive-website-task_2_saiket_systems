// ===============================================
// 1. Email Subscription Form Validation Logic
// ===============================================

// 1.1. Get references to the elements
const subscribeForm = document.getElementById("subscribe-form");
const emailInput = document.getElementById("email-input");
const validationMessage = document.getElementById("validation-message");

// 1.2. Function to validate email format (simple regex)
function isValidEmail(email) {
  // Basic pattern for email: something@something.domain
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

// 1.3. Attach the event listener to the form submission
if (subscribeForm) {
  subscribeForm.addEventListener("submit", function (event) {
    // Prevent the default form submission (which reloads the page)
    event.preventDefault();

    const email = emailInput.value.trim();

    // 1.4. Perform validation logic
    if (email === "") {
      validationMessage.textContent = "Please enter your email address.";
      validationMessage.className = "text-danger";
      emailInput.focus();
    } else if (!isValidEmail(email)) {
      validationMessage.textContent =
        "Please enter a valid email format (e.g., example@domain.com).";
      validationMessage.className = "text-danger";
      emailInput.focus();
    } else {
      // Validation successful!
      validationMessage.textContent = `Thank you for subscribing, ${email}!`;
      validationMessage.className = "text-success";
      emailInput.value = ""; // Clear the input field

      // In a real application, you would send this data to a server here.
    }
  });
}

// ===============================================
// 2. Dynamic Product Loading Logic
// ===============================================

// 2.1. Get references to the new elements
const categoryButtons = document.querySelectorAll(".category-btn");
const productDisplayArea = document.getElementById("product-display-area");
const displayTitle = document.getElementById("display-title");
const imageResults = document.getElementById("image-results");

// 2.2. Function to handle the results (This is what the tool output will feed into)
function handleImageResults(imageCollection) {
  let htmlContent = "";
  const images = imageCollection.results;

  if (images && images.length > 0) {
    images.forEach((image) => {
      const description = image.description || "E-Store Product";
      const url = image.content_url;

      // Use Bootstrap columns for a responsive 2x2 grid
      htmlContent += `
                <div class="col-6 col-md-4 col-lg-3">
                    <div class="card h-100 shadow-sm">
                        <img src="${url}" class="card-img-top" alt="${description}" style="height: 150px; object-fit: cover;">
                        <div class="card-body p-2">
                            <h6 class="card-title fw-bold text-truncate">${description}</h6>
                            <p class="card-text text-success fw-bold mb-1">$49.99</p>
                            <a href="#" class="btn btn-primary-custom btn-sm w-100">Buy Now</a>
                        </div>
                    </div>
                </div>
            `;
    });
  } else {
    htmlContent =
      '<div class="col-12 text-center text-danger">Sorry, no products found for this category.</div>';
  }

  imageResults.innerHTML = htmlContent;
}

// 2.3. Function to fetch images (Agent will execute this)
function fetchImages(query) {
  // This is the call that triggers the image_retrieval tool
  image_retrieval: search(query, 4);
}

// 2.4. Add event listeners to all category buttons
categoryButtons.forEach((button) => {
  button.addEventListener("click", function () {
    // Get the search query from the data-category attribute
    const categoryQuery = this.getAttribute("data-category");
    const categoryName = this.parentNode.querySelector("h5").textContent;

    // Update the title and make the display area visible
    displayTitle.textContent = `Latest in ${categoryName}`;
    productDisplayArea.style.display = "block";

    // Clear previous results and show loading message
    imageResults.innerHTML =
      '<div class="col-12 text-center text-muted">Loading products...</div>';

    // Call the function to fetch images
    fetchImages(categoryQuery);

    // Optional: Scroll down to the new section
    productDisplayArea.scrollIntoView({ behavior: "smooth" });
  });
});

// ===============================================
// 3. Dark Mode Toggle Logic
// ===============================================

const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    // Toggle the 'dark-mode' class on the body
    body.classList.toggle("dark-mode");

    // Update the button icon based on the current state
    const isDarkMode = body.classList.contains("dark-mode");

    if (isDarkMode) {
      themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
    } else {
      themeToggle.innerHTML = '<i class="bi bi-moon-fill"></i>';
    }

    // Optional: Save the user's preference to local storage
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  });

  // Check for saved preference on page load
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
  } else {
    themeToggle.innerHTML = '<i class="bi bi-moon-fill"></i>';
  }
}
