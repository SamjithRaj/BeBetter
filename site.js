if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove("pending");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });

  for (const element of document.querySelectorAll("[data-reveal]")) {
    if (element.getBoundingClientRect().top < window.innerHeight) continue;
    element.classList.add("pending");
    observer.observe(element);
  }
}

// Leave the complete logo grid available without scripts or motion.
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
function updateCarousels() {
  for (const section of document.querySelectorAll(".clients")) {
    const list = section.querySelector(".logo-grid");
    const existing = section.querySelector(".logo-window");
    if (existing && motionPreference.matches) {
      existing.replaceWith(list);
      section.querySelector(".carousel-button").remove();
    }
    if (motionPreference.matches || existing) continue;

    const viewport = document.createElement("div");
    viewport.className = "logo-window";
    const belt = document.createElement("div");
    belt.className = "logo-belt";
    const copy = list.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    list.before(viewport);
    viewport.append(belt);
    belt.append(list, copy);
    for (const image of belt.querySelectorAll("img")) image.loading = "eager";

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "carousel-button";
    toggle.textContent = "Pause logos";
    section.querySelector("h2").before(toggle);
    toggle.addEventListener("click", () => {
      const paused = viewport.classList.toggle("paused");
      toggle.textContent = paused ? "Resume logos" : "Pause logos";
    });
  }
}
updateCarousels();
motionPreference.addEventListener("change", updateCarousels);
