const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const dialog = document.querySelector(".demo-dialog");
const dialogMessage = dialog.querySelector("[data-dialog-message]");
const closeDialogButton = dialog.querySelector(".dialog-close");
const confirmDialogButton = dialog.querySelector(".dialog-confirm");

const closeMenu = () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "開啟選單");
  mobileMenu.hidden = true;
  document.body.classList.remove("menu-open");
};

menuToggle.addEventListener("click", () => {
  const willOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(willOpen));
  menuToggle.setAttribute("aria-label", willOpen ? "關閉選單" : "開啟選單");
  mobileMenu.hidden = !willOpen;
  document.body.classList.toggle("menu-open", willOpen);
});

mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

window.addEventListener("resize", () => {
  if (window.innerWidth > 960) closeMenu();
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 16);
}, { passive: true });

const showDemoDialog = (message) => {
  dialogMessage.textContent = message;
  if (typeof dialog.showModal === "function") dialog.showModal();
};

document.querySelectorAll("[data-booking]").forEach((button) => {
  button.addEventListener("click", () => {
    closeMenu();
    showDemoDialog("此為商用網站設計示範，預約不會送出，也不會儲存任何資料。正式合作後，可串接品牌的預約表單或 LINE。");
  });
});

document.querySelectorAll("[data-demo-action]").forEach((button) => {
  button.addEventListener("click", () => {
    showDemoDialog(`${button.dataset.demoAction} 為情境展示入口，目前沒有連到任何真實帳號，也不會傳送資料。`);
  });
});

document.querySelectorAll("[data-legal]").forEach((button) => {
  button.addEventListener("click", () => {
    showDemoDialog(`${button.dataset.legal} 為示範網站版型入口，正式品牌網站會依實際服務、資料蒐集方式與聯絡窗口提供完整內容。`);
  });
});

const closeDialog = () => dialog.close();
closeDialogButton.addEventListener("click", closeDialog);
confirmDialogButton.addEventListener("click", closeDialog);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

document.querySelectorAll(".favorite").forEach((button) => {
  button.addEventListener("click", () => {
    const pressed = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!pressed));
    button.textContent = pressed ? "♡" : "♥";
  });
});

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    const answer = document.getElementById(button.getAttribute("aria-controls"));
    button.setAttribute("aria-expanded", String(!expanded));
    button.querySelector("span").textContent = expanded ? "＋" : "−";
    answer.hidden = expanded;
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  revealObserver.observe(element);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") closeMenu();
});
