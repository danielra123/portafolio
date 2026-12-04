"use client";

import { useLayoutEffect } from "react";

export function ScrollToTopOnEntry() {
  useLayoutEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    const previousScrollBehavior = document.documentElement.style.scrollBehavior;

    window.history.scrollRestoration = "manual";
    document.documentElement.style.scrollBehavior = "auto";

    const hash = window.location.hash;
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;

    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
    document.documentElement.style.scrollBehavior = previousScrollBehavior;

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  return null;
}
