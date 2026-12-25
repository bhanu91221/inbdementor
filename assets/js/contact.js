// Sends the form without leaving the page. If this script fails, the form still posts normally.
{
  const form = document.getElementById("message");
  const status = document.getElementById("message-status");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const button = form.querySelector("button");
    button.disabled = true;
    status.textContent = "Sending...";
    try {
      const reply = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!reply.ok) throw new Error(reply.status);
      form.reset();
      status.textContent = form.dataset.sent;
    } catch {
      status.textContent = "Your message was not sent. Please check your connection and try again.";
    }
    button.disabled = false;
  });
}
