import { useEffect } from "react";

/**
 * Fades elements up the first time they scroll into view.
 *
 * Add className="reveal" to any element (and optionally
 * style={{ "--i": index }} to stagger siblings). Pass the values the page
 * waits on (e.g. fetched data) as `deps` so elements that render later get
 * picked up too.
 */
const useScrollReveal = (deps = []) => {
  useEffect(() => {
    const items = Array.from(
      document.querySelectorAll(".reveal:not(.is-visible)")
    );
    if (items.length === 0) return;

    // very old browsers: just show everything
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};

export default useScrollReveal;
