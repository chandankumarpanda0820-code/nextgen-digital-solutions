
/* =========================================
   NGDS FAQ ACCORDION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const faqItems = document.querySelectorAll(".ngds-faq-item");

  faqItems.forEach((item) => {

    const question = item.querySelector(".ngds-faq-question");
    const answer = item.querySelector(".ngds-faq-answer");

    if (!question || !answer) return;

    question.addEventListener("click", () => {

      const isCurrentlyOpen =
        question.getAttribute("aria-expanded") === "true";

      // Close all FAQ items
      faqItems.forEach((otherItem) => {

        const otherQuestion =
          otherItem.querySelector(".ngds-faq-question");

        const otherAnswer =
          otherItem.querySelector(".ngds-faq-answer");

        otherItem.classList.remove("is-open");

        if (otherQuestion) {
          otherQuestion.setAttribute("aria-expanded", "false");
        }

        if (otherAnswer) {
          otherAnswer.hidden = true;
        }

      });

      // Open selected item
      if (!isCurrentlyOpen) {

        item.classList.add("is-open");
        question.setAttribute("aria-expanded", "true");
        answer.hidden = false;

      }

    });

  });

});
