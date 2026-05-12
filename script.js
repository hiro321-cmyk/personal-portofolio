let themeBtn = document.getElementById("theme-btn");
let body = document.querySelector("body");

// load saved theme on page load
let savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  body.classList.add("active");
}

// toggle theme
themeBtn.addEventListener("click", function () {
  body.classList.toggle("active");

  // save in localStorage
  if (body.classList.contains("active")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
