const tabButtons = document.querySelectorAll("[data-tab-target]");
const pageViews = document.querySelectorAll(".page-view");
const navButtons = document.querySelectorAll(".tab-nav .tab-button");

const modalBackdrop = document.querySelector("[data-modal]");
const openModalButtons = document.querySelectorAll("[data-open-modal]");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");
const waitlistForm = document.querySelector("[data-waitlist-form]");
const formFeedback = document.querySelector("[data-form-feedback]");
let lastFocusedElement = null;

function setActiveTab(targetId, shouldUpdateHash = true) {
  pageViews.forEach((view) => {
    view.classList.toggle("is-active", view.id === targetId);
  });

  navButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tabTarget === targetId);
  });

  if (shouldUpdateHash) {
    history.replaceState(null, "", `#${targetId}`);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

tabButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    setActiveTab(button.dataset.tabTarget);
  });
});

function openModal() {
  if (!modalBackdrop) {
    return;
  }

  lastFocusedElement = document.activeElement;
  modalBackdrop.hidden = false;
  document.body.classList.add("modal-open");

  const input = modalBackdrop.querySelector("input");
  input?.focus();
}

function closeModal() {
  if (!modalBackdrop) {
    return;
  }

  modalBackdrop.hidden = true;
  document.body.classList.remove("modal-open");
  lastFocusedElement?.focus?.();
}

openModalButtons.forEach((button) => {
  button.addEventListener("click", openModal);
});

closeModalButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

modalBackdrop?.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
    closeModal();
  }
});

waitlistForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = new FormData(waitlistForm).get("email");
  formFeedback.textContent = `Thanks${email ? `, ${email}` : ""}. You're on the EKO waitlist.`;
  waitlistForm.reset();
});

const initialHash = window.location.hash.replace("#", "");
if (initialHash === "demo" || initialHash === "home") {
  setActiveTab(initialHash, false);
}
