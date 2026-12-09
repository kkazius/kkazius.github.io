(() => {
  const calendar = document.querySelector("[data-calendar]");
  if (!calendar) return;

  // Match these dates to the date-YYYY-MM-DD anchors in archive.html.
  const dates = new Set(["2026-12-08"]);
  const newest = [...dates].sort().at(-1);
  const initial = newest ? new Date(newest + "T00:00:00Z") : new Date();
  const month = new Date(Date.UTC(initial.getUTCFullYear(), initial.getUTCMonth(), 1));
  const monthFormat = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });
  const dayFormat = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" });
  const caption = calendar.querySelector("[data-month]");
  const note = calendar.querySelector("[data-month-note]");
  const table = calendar.querySelector("table");
  const grid = table.tBodies[0];

  function render() {
    const label = monthFormat.format(month);
    caption.textContent = label;
    table.setAttribute("aria-label", "Archive dates for " + label);
    grid.replaceChildren();
    const start = month.getUTCDay();
    const length = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 0)).getUTCDate();
    const monthKey = month.toISOString().slice(0, 7);
    const slots = Math.ceil((start + length) / 7) * 7;
    let hasEntries = false;

    for (let slot = 0; slot < slots; slot++) {
      if (slot % 7 === 0) grid.insertRow();
      const cell = grid.rows[grid.rows.length - 1].insertCell();
      const day = slot - start + 1;
      if (day < 1 || day > length) continue;
      const date = monthKey + "-" + String(day).padStart(2, "0");
      if (dates.has(date)) {
        const link = document.createElement("a");
        link.href = "archive.html#date-" + date;
        link.textContent = day;
        link.setAttribute("aria-label", "Entries for " + dayFormat.format(new Date(date + "T00:00:00Z")));
        cell.append(link);
        hasEntries = true;
      } else {
        cell.textContent = day;
      }
    }
    note.textContent = hasEntries ? "Underlined dates have entries." : "No entries this month.";
  }

  for (const button of calendar.querySelectorAll("[data-step]")) {
    button.addEventListener("click", () => {
      month.setUTCMonth(month.getUTCMonth() + Number(button.dataset.step));
      render();
    });
  }
  render();
  calendar.hidden = false;
})();
