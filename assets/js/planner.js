// Fills in the start date of each week, counting back from the exam date.
{
  const form = document.getElementById("dates");
  const exam = document.getElementById("exam");
  const note = document.getElementById("dates-note");
  const weeks = [...document.querySelectorAll("#weeks time")];
  const key = "inbde-exam-date";
  const day = { month: "short", day: "numeric" };
  const start = note.textContent;

  const show = () => {
    const [y, m, d] = exam.value.split("-").map(Number);
    const ok = y > 2000;
    weeks.forEach((slot, i) => {
      if (!ok) { slot.textContent = ""; return; }
      const from = new Date(y, m - 1, d - 7 * (weeks.length - i));
      slot.textContent = "from " + from.toLocaleDateString("en-US", day);
    });
    if (!ok) { note.textContent = start; return; }
    const first = new Date(y, m - 1, d - 7 * weeks.length);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const long = { month: "long", day: "numeric", year: "numeric" };
    note.textContent = first >= today
      ? "Week 1 starts on " + first.toLocaleDateString("en-US", long) + "."
      : "Week 1 would have started on " + first.toLocaleDateString("en-US", long) + ". Begin with your weakest topics, and keep weeks 11 and 12 as they are.";
  };

  try { exam.value = localStorage.getItem(key) || ""; } catch {}
  exam.addEventListener("input", () => { show(); try { localStorage.setItem(key, exam.value); } catch {} });
  document.getElementById("print").addEventListener("click", () => window.print());
  form.addEventListener("submit", e => e.preventDefault());
  form.hidden = false;
  show();
}
