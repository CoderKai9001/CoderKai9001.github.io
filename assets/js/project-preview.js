(function () {
  "use strict";

  const offset = 16;
  const margin = 8;

  function keepInViewport(position, size, limit) {
    return Math.max(margin, Math.min(position, limit - size - margin));
  }

  function followPointer(event) {
    if (event.pointerType === "touch") return;

    const preview = event.currentTarget.nextElementSibling;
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

  function stopFollowing(event) {
    event.currentTarget.nextElementSibling.classList.remove("is-following");
  }

  document.querySelectorAll(".project-preview a + img").forEach((preview) => {
    const link = preview.previousElementSibling;
    link.addEventListener("pointerenter", followPointer);
    link.addEventListener("pointermove", followPointer);
    link.addEventListener("pointerleave", stopFollowing);
    link.addEventListener("pointercancel", stopFollowing);
  });
})();
