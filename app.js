document.querySelectorAll("a.btn").forEach((a) => {
  a.addEventListener("click", (e) => {
    if (a.getAttribute("href") === "#") e.preventDefault();
  });
});
