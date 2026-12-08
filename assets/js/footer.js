
document.addEventListener("DOMContentLoaded", () => {
  const copyrightYear = document.getElementById("ngdsCopyrightYear");

  if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
  }
});
