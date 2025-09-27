window,addEventListener("load", () => {
document.body.classList.add("loaded");

});

document.getElementById("goBtn").addEventListener("click", () => {
  document.body.classList.remove("loaded");
  setTimeout(() => {
    window.location.href = "nextpage/next.html";
  }, 800);
});