
// ========================================
// MIRYS CLEANINGS - WEBSITE JAVASCRIPT
// ========================================

// Inbox that receives quote requests
const BUSINESS_EMAIL = "mirycleans@gmail.com";

// Free form submission service
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${BUSINESS_EMAIL}`;


// ========================================
// MOBILE NAVIGATION
// ========================================

const nav = document.getElementById("nav");
const toggle = document.querySelector(".menu-toggle");

if (nav && toggle) {
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";

    toggle.setAttribute("aria-expanded", String(!expanded));
    toggle.setAttribute("aria-label", expanded ? "Open menu" : "Close menu");

    nav.classList.toggle("open", !expanded);
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    });
  });
}


// ========================================
// AUTOMATIC SERVICE SELECTION
// ========================================

const serviceSelect = document.getElementById("service");

document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    if (serviceSelect) {
      serviceSelect.value = link.dataset.service;
    }
  });
});


// ========================================
// COPYRIGHT YEAR
// ========================================

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}


// ========================================
// QUOTE AND REVIEW FORMS
// ========================================

// Sends a form to the business inbox. buildPayload turns the
// filled-in fields into the email contents.
function setUpForm(id, successText, buildPayload) {
  const form = document.getElementById(id);
  const message = form?.querySelector(".form-message");

  if (!form || !message) {
    return;
  }

  const showMessage = (text, state = "") => {
    message.textContent = text;
    message.className = `form-message ${state}`.trim();
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    showMessage("");

    // Validate required fields
    if (!form.reportValidity()) {
      return;
    }

    const data = new FormData(form);

    // Basic spam protection
    if (data.get("website")) {
      return;
    }

    const field = name => String(data.get(name) || "").trim();
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonContent = submitButton.innerHTML;

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    showMessage("Sending...");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({ ...buildPayload(field), _template: "table" })
      });

      if (!response.ok) {
        throw new Error(`Submission failed: ${response.status}`);
      }

      const result = await response.json();

      if (result.success === false || result.success === "false") {
        throw new Error(result.message || "Submission rejected");
      }

      showMessage(successText, "success");
      form.reset();

    } catch (error) {
      console.error("Form submission error:", error);
      showMessage(
        "Sorry, that didn't send. Please try again, or call or text 405-500-6287.",
        "error"
      );

    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonContent;
    }
  });
}

setUpForm(
  "quote-form",
  "Thank you! We got your request and will be in touch about your free quote.",
  field => {
    const payload = {
      name: field("name"),
      phone: field("phone"),
      service: field("service"),
      location: field("location"),
      details: field("details") || "Not provided",
      _subject: "New Mirys Cleanings Quote Request"
    };

    // Email is optional, so only include it when there is one
    if (field("email")) {
      payload.email = field("email");
      payload._replyto = field("email");
    }

    return payload;
  }
);

// Reviews arrive by email. They are not posted automatically.
setUpForm(
  "review-form",
  "Thank you for your review! We really appreciate it.",
  field => ({
    name: field("name"),
    rating: field("rating"),
    business: field("business") || "Not provided",
    review: field("review"),
    "OK to show on website": field("permission") || "No",
    _subject: "New Mirys Cleanings Customer Review"
  })
);
