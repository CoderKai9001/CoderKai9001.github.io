(function () {
  "use strict";

  const preview = document.querySelector(".project-preview img");
  const link = preview.previousElementSibling;
  const offset = 16;
  const margin = 8;

  function keepInViewport(position, size, limit) {
    return Math.max(margin, Math.min(position, limit - size - margin));
  }

  function followPointer(event) {
    if (event.pointerType === "touch") return;

    preview.classList.add("is-following");
    const width = preview.offsetWidth;
    const height = preview.offsetHeight;
    const viewport = document.documentElement;

    let left = event.clientX + offset;
    let top = event.clientY + offset;
    if (left + width + margin > viewport.clientWidth) {
      left = event.clientX - width - offset;
    }
    if (top + height + margin > viewport.clientHeight) {
      top = event.clientY - height - offset;
    }
    preview.style.setProperty("--preview-left", `${keepInViewport(left, width, viewport.clientWidth)}px`);
    preview.style.setProperty("--preview-top", `${keepInViewport(top, height, viewport.clientHeight)}px`);
  }

  function stopFollowing() {
    preview.classList.remove("is-following");
  }

  link.addEventListener("pointerenter", followPointer);
  link.addEventListener("pointermove", followPointer);
  link.addEventListener("pointerleave", stopFollowing);
  link.addEventListener("pointercancel", stopFollowing);
})();
