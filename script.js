const params = new URLSearchParams(window.location.search);
const mail = (params.get("q") ?? "").trim();
const status = document.getElementById("status");
const fallback = document.getElementById("fallback");

// Jednoduchá kontrola, aby tam nebylo nic nečekaného
if (mail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
    const target = `mailto:${encodeURIComponent(mail)}`;
    fallback.href = target;
    status.textContent = `Opening mail for ${mail}...`;
    window.location.href = target;
} else {
    status.textContent = "Missing ?q=";
    fallback.style.display = "none";
}
