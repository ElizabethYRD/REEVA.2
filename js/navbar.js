// REEVA | navbar.js — navbar y menú móvil compartidos (se crean una sola vez para todas las páginas).
const nav = document.createElement('header');
nav.className = 'nav';
nav.innerHTML = `
  <div class="wrap nav__in">
    <a href="index.html" class="nav__logo" aria-label="REEVA home"><img src="img/shared/logo.webp" alt="REEVA"></a>
    <ul class="nav__links">
      ${PAGES.map(p => `<li><a href="${p.href}" data-key="${p.key}">${p.label}</a></li>`).join('')}
    </ul>
    <div class="nav__icons">
      <button class="icon-btn" id="loginOpen" type="button" aria-label="Log in">${ICONS.user}</button>
      <button class="icon-btn" id="bagBtn" type="button" aria-label="Open bag">${ICONS.bag}<span class="bag-count" id="bagCount">0</span></button>
      <button class="icon-btn nav__burger" id="burger" type="button" aria-label="Open menu">${ICONS.menu}</button>
    </div>
  </div>`;
document.body.prepend(nav);
// Enlace "saltar al contenido" (accesibilidad)
const mainEl = document.querySelector('main');
if (mainEl) { mainEl.id = mainEl.id || 'main'; nav.insertAdjacentHTML('beforebegin', `<a class="skip" href="#${mainEl.id}">Skip to content</a>`); }
const mmenu = document.createElement('nav');
mmenu.className = 'mmenu';
mmenu.innerHTML =
  `<button class="icon-btn mmenu__close" id="mclose" type="button" aria-label="Close menu">${ICONS.close}</button>` +
  PAGES.map(p => `<a href="${p.href}" data-key="${p.key}">${p.label}</a>`).join('');
document.body.appendChild(mmenu);
document.getElementById('burger').addEventListener('click', () => { mmenu.classList.add('open'); document.body.style.overflow = 'hidden'; });
document.getElementById('mclose').addEventListener('click', () => { mmenu.classList.remove('open'); document.body.style.overflow = ''; });

/* REEVA — Login modal */
const loginModalStyles = document.createElement("link");
loginModalStyles.rel = "stylesheet";
loginModalStyles.href = "css/login-modal.css";
document.head.appendChild(loginModalStyles);

const loginOverlay = document.createElement("div");
loginOverlay.className = "login-overlay";
loginOverlay.id = "loginOverlay";
loginOverlay.hidden = true;

loginOverlay.innerHTML = `
  <section class="login-modal" role="dialog"
    aria-modal="true" aria-labelledby="loginTitle">

    <button class="login-modal__close" id="loginClose"
      type="button" aria-label="Cerrar ventana">&times;</button>

    <header class="login-modal__brand">
      <img class="login-modal__logo"
        src="img/shared/logo.webp" alt="REEVA">
      <h2 id="loginTitle">Welcome back</h2>
      <p id="loginSubtitle">Log in to your REEVA account</p>
    </header>

    <div class="login-modal__tabs">
      <button type="button" id="modalLoginTab" class="active">Log in</button>
      <button type="button" id="modalSignupTab">Sign up</button>
    </div>

    <button type="button" class="login-modal__google" id="modalGoogle">
      <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
        alt="">
      Continue with Google
    </button>

    <div class="login-modal__divider">OR CONTINUE WITH EMAIL</div>

    <form id="modalAuthForm" class="login-modal__form">
      <label>
        Email address
        <input id="modalEmail" type="email"
          placeholder="you@example.com" autocomplete="email" required>
      </label>

      <label>
        Password
        <input id="modalPassword" type="password"
          placeholder="Enter your password" minlength="6"
          autocomplete="current-password" required>
      </label>

      <button type="submit" class="login-modal__submit" id="modalSubmit">
        Log in
      </button>
    </form>

    <p class="login-modal__message" id="modalMessage"
      role="status" aria-live="polite"></p>
  </section>
`;

document.body.appendChild(loginOverlay);

const loginOpen = document.getElementById("loginOpen");
const loginClose = document.getElementById("loginClose");
const modalLoginTab = document.getElementById("modalLoginTab");
const modalSignupTab = document.getElementById("modalSignupTab");
const modalGoogle = document.getElementById("modalGoogle");
const modalAuthForm = document.getElementById("modalAuthForm");
const modalEmail = document.getElementById("modalEmail");
const modalPassword = document.getElementById("modalPassword");
const modalSubmit = document.getElementById("modalSubmit");
const modalMessage = document.getElementById("modalMessage");
const modalTitle = document.getElementById("loginTitle");
const modalSubtitle = document.getElementById("loginSubtitle");

let modalIsRegistering = false;

function openLoginModal() {
  loginOverlay.hidden = false;
  document.body.style.overflow = "hidden";
  modalMessage.textContent = "";
  loginClose.focus();
}

function closeLoginModal() {
  loginOverlay.hidden = true;
  document.body.style.overflow = "";
  loginOpen.focus();
}

function setModalMode(registering) {
  modalIsRegistering = registering;
  modalLoginTab.classList.toggle("active", !registering);
  modalSignupTab.classList.toggle("active", registering);
  modalTitle.textContent = registering ? "Create your account" : "Welcome back";
  modalSubtitle.textContent = registering
    ? "Join the REEVA community"
    : "Log in to your REEVA account";
  modalSubmit.textContent = registering ? "Create account" : "Log in";
  modalPassword.autocomplete = registering ? "new-password" : "current-password";
  modalMessage.textContent = "";
}

loginOpen.addEventListener("click", openLoginModal);
loginClose.addEventListener("click", closeLoginModal);
modalLoginTab.addEventListener("click", () => setModalMode(false));
modalSignupTab.addEventListener("click", () => setModalMode(true));

loginOverlay.addEventListener("click", event => {
  if (event.target === loginOverlay) closeLoginModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !loginOverlay.hidden) closeLoginModal();
});

import("./auth.js").then(({ signInWithGoogle, registerWithEmail, loginWithEmail }) => {
  modalGoogle.addEventListener("click", async () => {
    modalMessage.textContent = "";
    modalGoogle.disabled = true;

    try {
      await signInWithGoogle();
      closeLoginModal();
    } catch (error) {
      modalMessage.textContent =
        error.code === "auth/popup-closed-by-user"
          ? "Google sign-in was cancelled."
          : `Google sign-in failed (${error.code || "error"}).`;
    } finally {
      modalGoogle.disabled = false;
    }
  });

  modalAuthForm.addEventListener("submit", async event => {
    event.preventDefault();
    modalSubmit.disabled = true;
    modalMessage.textContent = "";

    try {
      if (modalIsRegistering) {
        await registerWithEmail(modalEmail.value.trim(), modalPassword.value);
      } else {
        await loginWithEmail(modalEmail.value.trim(), modalPassword.value);
      }
      closeLoginModal();
    } catch (error) {
      const messages = {
        "auth/email-already-in-use": "This email already has an account.",
        "auth/invalid-email": "Please enter a valid email.",
        "auth/invalid-credential": "Incorrect email or password.",
        "auth/weak-password": "Use at least 6 characters for your password.",
        "auth/unauthorized-domain": "This domain is not authorized in Firebase."
      };

      modalMessage.textContent =
        messages[error.code] || `Something went wrong (${error.code || "error"}).`;
    } finally {
      modalSubmit.disabled = false;
    }
  });
}).catch(error => {
  console.error("Could not load REEVA authentication:", error);
  modalMessage.textContent = "Authentication could not be loaded. Please refresh.";
});
