/** A local draft, with no form submission or storage. The concept shell owns
 * the review / copy / mail dialogue. The visible summary also works without it. */
type Draft = { summary: string; question: string; blocked?: boolean };

export function enquiryPlanner(to: string, subject: string, build: (value: (id: string) => string) => Draft) {
  const panel = document.querySelector<HTMLElement>("[data-planner]")!;
  const summary = panel.querySelector<HTMLElement>("output")!;
  const next = panel.querySelector<HTMLButtonElement>("[data-review]")!;
  const controls = panel.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select");
  const value = (id: string) =>
    panel.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`)!.value.trim();

  const update = () => {
    const invalid = Array.from(controls).find((field) => !field.validity.valid);
    if (invalid) {
      next.disabled = true;
      summary.textContent = invalid.validationMessage;
      return;
    }
    const draft = build(value);
    summary.textContent = draft.summary;
    next.disabled = !!draft.blocked;
    return draft;
  };

  panel.addEventListener("input", update);
  panel.addEventListener("change", update);
  next.addEventListener("click", () => {
    const draft = update();
    if (!draft || draft.blocked) return;
    const body = [draft.summary, draft.question].join("\n\n");
    const event = new CustomEvent("mm:enquiry", {
      cancelable: true,
      detail: { to, subject, body },
    });
    if (window.dispatchEvent(event)) {
      summary.textContent = body + "\n\nEmail " + to + " to enquire.";
    }
  });
  update();
  panel.hidden = false;
}
