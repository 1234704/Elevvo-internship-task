document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  // Input fields
  const name = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  // Error elements
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const subjectError = document.getElementById("subjectError");
  const messageError = document.getElementById("messageError");

  let isValid = true;

  // Clear previous errors
  nameError.style.display = "none";
  emailError.style.display = "none";
  subjectError.style.display = "none";
  messageError.style.display = "none";

  // Validate Name
  if (!name) {
    nameError.textContent = "Full Name is required.";
    nameError.style.display = "block";
    isValid = false;
  }

  // Validate Email
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email) {
    emailError.textContent = "Email is required.";
    emailError.style.display = "block";
    isValid = false;
  } else if (!email.match(emailPattern)) {
    emailError.textContent = "Enter a valid email address.";
    emailError.style.display = "block";
    isValid = false;
  }

  // Validate Subject
  if (!subject) {
    subjectError.textContent = "Subject is required.";
    subjectError.style.display = "block";
    isValid = false;
  }

  // Validate Message
  if (!message) {
    messageError.textContent = "Message cannot be empty.";
    messageError.style.display = "block";
    isValid = false;
  }

  // If form is valid
  if (isValid) {
    alert("Form submitted successfully!");
    this.reset();
  }
});

