
/* =========================================
   NEXTGEN DIGITAL SOLUTIONS
   CONTACT FORM VALIDATION
   WHATSAPP ENQUIRY INTEGRATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  const contactForm = document.getElementById("ngContactForm");

  if (!contactForm) return;

  contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get form values
    const name = document.getElementById("ngContactName")?.value.trim();
    const email = document.getElementById("ngContactEmail")?.value.trim();
    const phone = document.getElementById("ngContactPhone")?.value.trim();
    const service = document.getElementById("ngContactService")?.value;
    const subject = document.getElementById("ngContactSubject")?.value.trim();
    const message = document.getElementById("ngContactMessage")?.value.trim();

    // Validation patterns
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\+?[0-9\s-]{10,16}$/;

    // Name validation
    if (!name) {
      alert("Please enter your full name.");
      return;
    }

    // Email validation
    if (!email || !emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Phone validation
    if (!phone || !phonePattern.test(phone)) {
      alert("Please enter a valid phone number.");
      return;
    }

    // Service validation
    if (!service) {
      alert("Please select an interested service.");
      return;
    }

    // Message validation
    if (!message || message.length < 10) {
      alert("Please enter at least 10 characters in project details.");
      return;
    }

    // =====================================
    // PREPARE WHATSAPP MESSAGE
    // =====================================

    const whatsappNumber = "918984240820";

    const whatsappMessage = `
*NEW WEBSITE ENQUIRY*
*NextGen Digital Solutions*

━━━━━━━━━━━━━━━━━━

*Customer Details*

Name: ${name}
Email: ${email}
Phone: ${phone}

━━━━━━━━━━━━━━━━━━

*Project Details*

Interested Service: ${service}
Subject: ${subject || "Not Provided"}

Message:
${message}

━━━━━━━━━━━━━━━━━━
Enquiry received from NextGen Digital Solutions Website.
        `;

    // Encode message for WhatsApp URL
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // WhatsApp URL
    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank");

    // Reset form
    contactForm.reset();

  });

});
