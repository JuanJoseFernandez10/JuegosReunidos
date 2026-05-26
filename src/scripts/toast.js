const toastContainer = document.createElement("div");
toastContainer.id = "toast-container";
toastContainer.style.cssText = `
  position: fixed; bottom: 20px; right: 20px; z-index: 9999;
  display: flex; flex-direction: column; gap: 10px;
`;
document.addEventListener("DOMContentLoaded", () => {
  document.body.appendChild(toastContainer);
});

export function mostrarToast(mensaje, tipo = "info") {
  const colores = {
    exito: { bg: "#16a34a", icono: "✓" },
    error: { bg: "#dc2626", icono: "✕" },
    info: { bg: "#2563eb", icono: "ℹ" },
    warning: { bg: "#d97706", icono: "⚠" },
  };
  const { bg, icono } = colores[tipo] || colores.info;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.style.cssText = `
    background: ${bg}; color: white; padding: 12px 20px;
    border-radius: 8px; font-weight: 600; font-size: 1rem;
    display: flex; align-items: center; gap: 10px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.25);
    animation: slideIn 0.3s ease-out;
    cursor: pointer;
  `;
  toast.innerHTML = `<span style="font-size:1.2rem">${icono}</span><span>${mensaje}</span>`;

  toast.addEventListener("click", () => {
    toast.style.animation = "slideOut 0.3s ease-in";
    setTimeout(() => toast.remove(), 300);
  });

  toastContainer.appendChild(toast);

  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.animation = "slideOut 0.3s ease-in";
      setTimeout(() => toast.remove(), 300);
    }
  }, 4000);
}

const estiloAnimaciones = document.createElement("style");
estiloAnimaciones.textContent = `
  @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
`;
document.head.appendChild(estiloAnimaciones);
