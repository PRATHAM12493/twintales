/* RSVP validation and submission. */
window.initRsvp = function () {
  "use strict";
  const form = document.getElementById("rsvp-form");
  const message = document.getElementById("rsvp-message");
  const button = form.querySelector('button[type="submit"]');
  const { data, isTbd, setText } = window.Site;
  const text = data.rsvp || {};

  const rules = {
    firstName: "Please enter your first name.",
    lastName: "Please enter your last name.",
    familyName: "Please enter your family name.",
    members: "Please enter how many of you are coming (1 to 30).",
    attending: "Please choose whether you can attend."
  };

  function controls(name) {
    return Array.from(form.querySelectorAll('[name="' + name + '"]'));
  }

  function check(name) {
    const inputs = controls(name);
    let ok;
    if (inputs[0].disabled) ok = true;   // field belongs to the other reply type
    else if (name === "attending") ok = inputs.some((i) => i.checked);
    else if (name === "members") {
      const value = inputs[0].value;
      const needed = form.elements.attending.value !== "no";
      ok = !inputs[0].validity.badInput && (value === "" ? !needed : /^([1-9]|[12][0-9]|30)$/.test(value));
    } else ok = inputs[0].value.trim().length > 0;
    document.getElementById(name + "-error").textContent = ok ? "" : rules[name];
    inputs.forEach((i) => i.setAttribute("aria-invalid", String(!ok)));
    return ok;
  }

  Object.keys(rules).forEach((name) => {
    controls(name).forEach((input) => {
      input.addEventListener(input.type === "radio" ? "change" : "input", () => {
        if (input.getAttribute("aria-invalid") === "true") check(name);
      });
    });
  });

  /* Shows the fields for "Just me" or for a family reply. */
  function setMode() {
    const mode = form.elements.rsvpType.value;
    form.querySelectorAll("[data-mode]").forEach((row) => {
      const active = row.dataset.mode === mode;
      row.hidden = !active;
      row.querySelectorAll("input").forEach((input) => {
        input.disabled = !active;   // disabled fields are not sent
        input.removeAttribute("aria-invalid");
      });
      row.querySelectorAll(".error").forEach((error) => { error.textContent = ""; });
    });
  }
  controls("rsvpType").forEach((radio) => radio.addEventListener("change", setMode));
  setMode();

  // "Can't attend" means the member count is no longer needed.
  controls("attending").forEach((radio) => radio.addEventListener("change", () => {
    if (controls("members")[0].getAttribute("aria-invalid") === "true") check("members");
  }));

  function show(body, withContacts) {
    setText(message, body);
    if (withContacts) {
      const line = document.createElement("p");
      (data.contacts || []).forEach((contact, i) => {
        if (i) line.append(" / ");
        const a = document.createElement("a");
        a.href = "tel:" + contact.tel;
        a.textContent = contact.display;
        line.append(a);
      });
      message.append(line);
    }
    message.hidden = false;
    message.focus();
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    message.hidden = true;
    const invalid = Object.keys(rules).filter((name) => !check(name));
    if (invalid.length) { controls(invalid[0])[0].focus(); return; }

    const fields = new FormData(form);
    if (fields.get("_gotcha")) return;   // spam bot

    if (isTbd(text.endpoint)) { show(text.noEndpoint, true); return; }

    const payload = new URLSearchParams();
    fields.forEach((value, key) => {
      let clean = String(value).trim();
      // Stops a reply being read as a spreadsheet formula.
      if (/^[=+\-@]/.test(clean)) clean = "'" + clean;
      payload.append(key, clean);
    });

    button.disabled = true;
    try {
      const response = await fetch(text.endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: payload
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const reply = await response.json().catch(() => ({}));
      if (reply.ok === false || reply.result === "error") throw new Error("Rejected");
      const thanks = fields.get("attending") === "yes" ? text.thankYouYes : text.thankYouNo;
      form.hidden = true;
      let name = String(fields.get("firstName") || "").trim();
      if (fields.get("rsvpType") === "family") {
        const family = String(fields.get("familyName")).trim();
        name = /family$/i.test(family) ? family : family + " family";
      }
      show(thanks.replace("{name}", () => name), false);
    } catch (error) {
      show(text.failed, true);
    } finally {
      button.disabled = false;
    }
  });
};
