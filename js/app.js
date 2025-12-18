(() => {
  // Menú mobile (sin librerías)
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.querySelector("#navMenu");

  if (toggle && menu) {
    const setOpen = (open) => {
      menu.style.display = open ? "flex" : "none";
      toggle.setAttribute("aria-expanded", String(open));
    };
    setOpen(false);

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });
  }

  // Validación simple + mailto (formulario funcional)
  const form = document.querySelector("#contactForm");
  const setError = (name, msg) => {
    const el = document.querySelector(`[data-error-for="${name}"]`);
    if (el) el.textContent = msg || "";
  };

  const isEmailValid = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = new FormData(form);
      const nombre = String(data.get("nombre") || "").trim();
      const email = String(data.get("email") || "").trim();
      const telefono = String(data.get("telefono") || "").trim();
      const mensaje = String(data.get("mensaje") || "").trim();

      let ok = true;
      setError("nombre", "");
      setError("email", "");
      setError("mensaje", "");

      if (!nombre) { setError("nombre", "Ingresá tu nombre."); ok = false; }
      if (!email || !isEmailValid(email)) { setError("email", "Ingresá un email válido."); ok = false; }
      if (!mensaje) { setError("mensaje", "Escribí tu mensaje."); ok = false; }

      if (!ok) return;

      const to = "info@mgobras.com.ar";
      const subject = encodeURIComponent(`Consulta - Estudio Urbano (${nombre})`);
      const bodyLines = [
        `Nombre: ${nombre}`,
        `Email: ${email}`,
        telefono ? `Teléfono: ${telefono}` : null,
        "",
        "Mensaje:",
        mensaje
      ].filter(Boolean);

      const body = encodeURIComponent(bodyLines.join("\n"));
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    });
  }

  // Registrar Service Worker
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
