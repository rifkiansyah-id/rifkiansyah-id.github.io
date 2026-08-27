document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    }),
    { threshold: 0.08 }
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

  const button = document.querySelector(".menu-button");
  const navigation = document.querySelector(".nav");
  if (button && navigation) {
    button.addEventListener("click", () => {
      const open = navigation.classList.toggle("open");
      button.textContent = open ? "CLOSE" : "MENU";
      button.setAttribute("aria-expanded", String(open));
    });
    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      navigation.classList.remove("open");
      button.textContent = "MENU";
      button.setAttribute("aria-expanded", "false");
    }));
  }
});
