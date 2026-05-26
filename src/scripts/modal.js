export function crearModal(titulo, contenidoHTML, onConfirm = null) {
  const overlay = document.createElement("div");
  overlay.id = "modal-overlay";
  overlay.style.cssText = `
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0,0,0,0.6); z-index: 10000;
    display: flex; align-items: center; justify-content: center;
    animation: fadeIn 0.2s ease-out;
  `;

  const modal = document.createElement("div");
  modal.style.cssText = `
    background: white; border-radius: 16px; padding: 0;
    max-width: 500px; width: 90%; max-height: 80vh; overflow-y: auto;
    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    animation: scaleIn 0.2s ease-out;
  `;

  const header = document.createElement("div");
  header.style.cssText = `
    display: flex; justify-content: space-between; align-items: center;
    padding: 20px 24px; border-bottom: 1px solid #e2e8f0;
  `;
  const h2 = document.createElement("h2");
  h2.textContent = titulo;
  h2.style.cssText = "margin: 0; font-size: 1.5rem; font-weight: 700; color: #1e293b;";

  const btnCerrar = document.createElement("button");
  btnCerrar.innerHTML = "&times;";
  btnCerrar.style.cssText = `
    background: none; border: none; font-size: 1.8rem; cursor: pointer;
    color: #94a3b8; padding: 0 4px; line-height: 1;
  `;
  btnCerrar.addEventListener("click", cerrarModal);

  header.appendChild(h2);
  header.appendChild(btnCerrar);
  modal.appendChild(header);

  const body = document.createElement("div");
  body.style.cssText = "padding: 24px;";
  if (typeof contenidoHTML === "string") {
    body.innerHTML = contenidoHTML;
  } else if (contenidoHTML instanceof HTMLElement) {
    body.appendChild(contenidoHTML);
  }
  modal.appendChild(body);

  const footer = document.createElement("div");
  footer.style.cssText = `
    display: flex; justify-content: flex-end; gap: 12px;
    padding: 16px 24px; border-top: 1px solid #e2e8f0;
  `;

  const btnCancelar = document.createElement("button");
  btnCancelar.textContent = "Cancelar";
  btnCancelar.style.cssText = `
    padding: 10px 20px; border-radius: 8px; border: 1px solid #cbd5e1;
    background: white; cursor: pointer; font-weight: 600; color: #475569;
  `;
  btnCancelar.addEventListener("click", cerrarModal);
  footer.appendChild(btnCancelar);

  if (onConfirm) {
    const btnConfirmar = document.createElement("button");
    btnConfirmar.textContent = "Confirmar";
    btnConfirmar.style.cssText = `
      padding: 10px 20px; border-radius: 8px; border: none;
      background: #2563eb; color: white; cursor: pointer; font-weight: 600;
    `;
    btnConfirmar.addEventListener("click", () => {
      onConfirm();
      cerrarModal();
    });
    footer.appendChild(btnConfirmar);
  }

  modal.appendChild(footer);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) cerrarModal();
  });

  document.addEventListener("keydown", handlerKeydown);
}

function handlerKeydown(e) {
  if (e.key === "Escape") cerrarModal();
}

function cerrarModal() {
  const overlay = document.getElementById("modal-overlay");
  if (overlay) {
    overlay.style.animation = "fadeOut 0.2s ease-in";
    setTimeout(() => {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }, 200);
  }
  document.removeEventListener("keydown", handlerKeydown);
}

const estilosModal = document.createElement("style");
estilosModal.textContent = `
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes fadeOut { from { opacity: 1; } to { opacity: 0; } }
  @keyframes scaleIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
`;
document.head.appendChild(estilosModal);
