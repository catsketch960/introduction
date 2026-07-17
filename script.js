const year = document.querySelector("#year");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

const timelineItems = document.querySelectorAll(".timeline li");

if ("IntersectionObserver" in window && timelineItems.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.2 }
  );

  timelineItems.forEach((item) => observer.observe(item));
} else {
  timelineItems.forEach((item) => item.classList.add("is-visible"));
}
