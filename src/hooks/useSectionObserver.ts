import { useEffect, useState } from "react";

/** Which section is in view, for the nav. `version` re-observes after the page is rebuilt (language switch). */
export function useSectionObserver(sectionIds: string[], version: string) {
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sectionIds, version]);

  return { activeSection };
}
