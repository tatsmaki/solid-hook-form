import { createSignal, onSettled } from "solid-js";

const isSectionActive = (section: Element) => {
  const rect = section.getBoundingClientRect();
  const viewportHeight = window.innerHeight;
  const visibleHeight = Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0);

  if (visibleHeight <= 0) {
    return false;
  }

  const isMostlyVisible = visibleHeight / rect.height >= 0.6;
  const fillsViewport = rect.top <= 1 && rect.bottom >= viewportHeight - 1;

  return isMostlyVisible || fillsViewport;
};

export const createHashObserver = (baseUrl: string) => {
  let isUserNavigation = false;
  let timerId: number | undefined;
  const [hash, setHash] = createSignal("");

  const isHash = (...args: string[]) => {
    return args.some((arg) => hash() === arg);
  };

  const onNavigation = (event: MouseEvent) => {
    const target = event.target as HTMLAnchorElement;
    const href = target.href;
    const hash = new URL(href).hash;

    isUserNavigation = true;
    setHash(hash);
    clearTimeout(timerId);

    timerId = setTimeout(() => {
      isUserNavigation = false;
    }, 1000);
  };

  onSettled(() => {
    const sections = document.querySelectorAll("section[id]");

    const updateHash = () => {
      if (isUserNavigation) {
        return;
      }

      const activeSection = [...sections].find(isSectionActive);
      const sectionId = activeSection?.getAttribute("id");

      if (!sectionId) {
        return;
      }

      const newHash = `#${sectionId}`;

      if (hash() === newHash) {
        return;
      }

      setHash(newHash);
      history.replaceState(null, "", baseUrl + newHash);
    };

    updateHash();
    window.addEventListener("scroll", updateHash, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateHash);
      clearTimeout(timerId);
    };
  });

  return {
    isHash,
    onNavigation
  };
};
