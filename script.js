"use strict";

// Toggle the mobile navigation menu and keep its accessibility state in sync.
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.classList.toggle("active", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

// Close the mobile menu after a navigation link is selected.
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// Keep the current year current without editing the footer manually.
document.getElementById("current-year").textContent = new Date().getFullYear();

// Validate the contact form and provide clear inline and status feedback.
const form = document.getElementById("contact-form");
const statusMessage = document.getElementById("form-status");
const fields = {
  name: document.getElementById("name"),
  email: document.getElementById("email"),
  message: document.getElementById("message")
};

function setFieldError(fieldName, message) {
  const field = fields[fieldName];
  const error = document.getElementById(`${fieldName}-error`);
  field.classList.toggle("invalid", Boolean(message));
  field.setAttribute("aria-invalid", String(Boolean(message)));
  field.setAttribute("aria-describedby", `${fieldName}-error`);
  error.textContent = message;
}

function validateField(fieldName) {
  const value = fields[fieldName].value.trim();

  if (fieldName === "name") {
    if (!value) {
      setFieldError(fieldName, "Please enter your name.");
      return false;
    }
    if (value.length < 2) {
      setFieldError(fieldName, "Name must be at least 2 characters.");
      return false;
    }
  }

  if (fieldName === "email") {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) {
      setFieldError(fieldName, "Please enter your email address.");
      return false;
    }
    if (!emailPattern.test(value)) {
      setFieldError(fieldName, "Please enter a valid email address.");
      return false;
    }
  }

  if (fieldName === "message") {
    if (!value) {
      setFieldError(fieldName, "Please enter a message.");
      return false;
    }
    if (value.length < 10) {
      setFieldError(fieldName, "Message must be at least 10 characters.");
      return false;
    }
  }

  setFieldError(fieldName, "");
  return true;
}

Object.keys(fields).forEach((fieldName) => {
  fields[fieldName].addEventListener("blur", () => validateField(fieldName));
  fields[fieldName].addEventListener("input", () => {
    if (fields[fieldName].classList.contains("invalid")) {
      validateField(fieldName);
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const isValid = Object.keys(fields)
    .map((fieldName) => validateField(fieldName))
    .every(Boolean);

  statusMessage.className = "form-status";

  if (!isValid) {
    statusMessage.textContent = "Please correct the highlighted fields.";
    statusMessage.classList.add("error");
    const firstInvalidField = form.querySelector(".invalid");
    if (firstInvalidField) firstInvalidField.focus();
    return;
  }

  statusMessage.textContent = "Thank you! Your message has been validated successfully.";
  statusMessage.classList.add("success");
  form.reset();
  Object.keys(fields).forEach((fieldName) => setFieldError(fieldName, ""));
});
