function toggleMenu() {
  const navLinks = document.querySelector(".nav-links");
  navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
}

// Redirect buttons and project cards
document.addEventListener("DOMContentLoaded", function () {
  // Redirect when "View My Work" button is clicked
  const viewWorkBtn = document.querySelector(".btn");
  if (viewWorkBtn) {
    viewWorkBtn.addEventListener("click", function () {
      window.location.href = "#projects"; // Scrolls to projects
    });
  }

  // Addinng real external links to redirecr to github for projects
  const projectLinks = document.querySelectorAll(".project-card a");
  projectLinks[0].addEventListener("click", function (event) {
    event.preventDefault();
    window.open(
      "https://github.com/Owethu927/JSL_Portfolio_Piece_CS20240253_PT02407_Group-A_Owethu-Mbalane_JSL11.git",
      "_blank"
    );
  });

  projectLinks[1].addEventListener("click", function (event) {
    event.preventDefault();
    window.open(
      "https://github.com/Owethu927/Module_6_CS20240253_PT02407_A_Owethu-Mbalane_JSL06.git",
      "_blank"
    );
  });

  // Contact button redirect
  const contactBtn = document.querySelector("#contact button");
  if (contactBtn) {
    contactBtn.addEventListener("click", function (event) {
      event.preventDefault();
      alert("Thank you! Your message has been sent.");
    });
  }
});
