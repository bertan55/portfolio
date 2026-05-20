// ── HELPERS ────────────────────────────────────────────────────────
const $ = id => document.getElementById(id);

// ── LOGIN (nur index.html) ─────────────────────────────────────────
const loginBtn     = $('loginBtn');
const passwordInput = $('passwordInput');
const loginScreen  = $('loginScreen');
const appContainer = $('appContainer');
const errorMessage = $('errorMessage');

if (loginBtn) {
    // Check auth state on load
    if (localStorage.getItem('authenticated') === 'true') {
        loginScreen.style.display = 'none';
        appContainer.style.display = 'flex';
    } else {
        loginScreen.style.display = 'flex';
        appContainer.style.display = 'none';
    }

    loginBtn.addEventListener('click', function () {
        loginBtn.disabled = true;
        loginBtn.textContent = 'Wird überprüft...';
        errorMessage.style.display = 'none';

        if (passwordInput.value === atob('Y3YyMDI2')) {
            loginScreen.style.display = 'none';
            appContainer.style.display = 'flex';
            localStorage.setItem('authenticated', 'true');
        } else {
            errorMessage.textContent = 'Falsches Passwort!';
            errorMessage.style.display = 'block';
            passwordInput.value = '';
            passwordInput.focus();
        }
        loginBtn.disabled = false;
        loginBtn.textContent = 'Zugriff';
    });

    passwordInput.addEventListener('keypress', e => {
        if (e.key === 'Enter' && !loginBtn.disabled) loginBtn.click();
    });
}

// ── UNTERSEITEN: Auth-Schutz ───────────────────────────────────────
if (!loginBtn) {
    if (localStorage.getItem('authenticated') !== 'true') {
        window.location.href = 'index.html';
    }
}

// ── LOGOUT ─────────────────────────────────────────────────────────
const logoutBtn = $('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
        localStorage.removeItem('authenticated');
        window.location.href = 'index.html';
    });
}

// ── HAMBURGER & SIDEBAR ────────────────────────────────────────────
const hamburgerBtn   = $('hamburgerBtn');
const sidebar        = $('sidebar');
const sidebarOverlay = $('sidebarOverlay');

function openSidebar() {
    sidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
    hamburgerBtn.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
    hamburgerBtn.classList.remove('active');
    document.body.style.overflow = '';
}

if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
        sidebar.classList.contains('active') ? closeSidebar() : openSidebar();
    });
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeSidebar);
}