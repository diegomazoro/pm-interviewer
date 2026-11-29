// "Feedback?" modal: opened from the nav's #feedback-fab, posts to
// /feedback with the current page name. Shared by the redesigned app pages
// (same logic the older pages still carry inline). Needs config.js and
// auth.js loaded first, and the #product-feedback-modal markup on the page.
(function () {
  const fab = document.getElementById("feedback-fab");
  const modal = document.getElementById("product-feedback-modal");
  if (!fab || !modal) return;
  const form = document.getElementById("product-feedback-form");
  const textarea = document.getElementById("product-feedback-text");
  const submitBtn = document.getElementById("product-feedback-submit");
  const status = document.getElementById("product-feedback-status");
  const DEFAULT_STATUS = "We read all the submissions carefully :)";

  function open() {
    status.textContent = DEFAULT_STATUS;
    textarea.value = "";
    modal.style.display = "flex";
    textarea.focus();
  }
  function close() {
    modal.style.display = "none";
  }

  fab.addEventListener("click", open);
  document.getElementById("product-feedback-close-btn").addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.style.display === "flex") close();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const message = textarea.value.trim();
    if (!message) return;
    submitBtn.disabled = true;
    status.textContent = "Sending...";
    try {
      const res = await fetch(`${CONFIG.backendUrl}/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeader() },
        body: JSON.stringify({ message, page: window.location.pathname.split("/").pop() }),
      });
      if (res.status === 401) {
        status.textContent = "Please log in again to send feedback.";
        submitBtn.disabled = false;
        return;
      }
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        status.textContent = data.detail || "Something went wrong sending your feedback.";
        submitBtn.disabled = false;
        return;
      }
      status.textContent = "Thanks, we got it!";
      submitBtn.disabled = false;
      setTimeout(close, 1200);
    } catch (err) {
      status.textContent = "Something went wrong. Please try again.";
      submitBtn.disabled = false;
    }
  });
})();
