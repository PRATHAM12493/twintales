/* Injects content/details.js into the page, then starts each module. */
(function () {
  "use strict";
  const data = window.SITE_DETAILS || {};

  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), data);
  const isTbd = (value) => typeof value !== "string" || value.trim() === "" || value.includes("[TBD");

  /* Writes text safely, highlighting any "[TBD ...]" parts. */
  function setText(el, value) {
    el.textContent = "";
    String(value).split(/(\[TBD[^\]]*\])/).forEach((part) => {
      if (!part) return;
      if (part.startsWith("[TBD")) {
        const mark = document.createElement("span");
        mark.className = "tbd";
        mark.textContent = part;
        el.appendChild(mark);
      } else {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  function fillText() {
    document.querySelectorAll("[data-text]").forEach((el) => {
      const value = get(el.dataset.text);
      if (value) setText(el, value);
      else if (el.hasAttribute("data-optional")) el.hidden = true;
    });
    if (data.pageTitle) document.title = data.pageTitle;
  }

  function fillPhotos() {
    document.querySelectorAll("[data-photo]").forEach((box) => {
      const photo = get(box.dataset.photo) || {};
      const label = document.createElement("span");
      label.className = "photo__label";
      label.setAttribute("aria-hidden", "true");
      label.textContent = "Photo placeholder: " + (photo.label || "");
      const img = document.createElement("img");
      img.alt = photo.alt || "";
      img.decoding = "async";
      img.addEventListener("error", () => {
        img.remove();
        label.removeAttribute("aria-hidden");
        box.setAttribute("role", "img");
        box.setAttribute("aria-label", photo.alt || "Photo placeholder");
      });
      img.src = photo.src || "";
      box.append(label, img);
    });
  }

  function fillContacts() {
    document.querySelectorAll("[data-contacts]").forEach((el) => {
      (data.contacts || []).forEach((contact, i) => {
        if (i) el.append(" / ");
        const a = document.createElement("a");
        a.href = "tel:" + contact.tel;
        a.textContent = contact.display;
        el.append(a);
      });
    });
  }

  function setMapLink() {
    const link = document.getElementById("map-link");
    const event = data.event || {};
    const query = encodeURIComponent([event.venue, event.venueAddress].join(", "));
    link.href = isTbd(event.mapLink)
      ? "https://www.google.com/maps/search/?api=1&query=" + query
      : event.mapLink;
  }

  function addCorners() {
    const ns = "http://www.w3.org/2000/svg";
    document.querySelectorAll(".ornate").forEach((card) => {
      ["tl", "tr", "bl", "br"].forEach((position) => {
        const svg = document.createElementNS(ns, "svg");
        svg.setAttribute("class", "corner corner--" + position);
        svg.setAttribute("aria-hidden", "true");
        const use = document.createElementNS(ns, "use");
        use.setAttribute("href", "#o-corner");
        svg.appendChild(use);
        card.appendChild(svg);
      });
    });
  }

  window.Site = { data, isTbd, setText };

  fillText();
  fillPhotos();
  fillContacts();
  setMapLink();
  addCorners();
  window.initNav();
  window.initMusic();
  window.initRsvp();
  window.initAnimations();
})();
