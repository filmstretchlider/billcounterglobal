
const WA_PHONE = "5491123215871";

function sendWhatsApp(message){
  const url = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

function recommend(){
  const business = document.getElementById("business").value;
  const volume = document.getElementById("volume").value;
  const counterfeit = document.getElementById("counterfeit").value;
  const speed = document.getElementById("speed").value;
  const out = document.getElementById("recommendation");
  let title = "Contadora profesional 1 bolsillo";
  let reason = "Para comercios con flujo normal de efectivo, lo más eficiente suele ser una contadora robusta con detección UV/MG/IR y suma por lote.";
  let bullets = ["Conteo rápido", "Detección de falsos", "Mantenimiento simple"];
  let model = "Línea recomendada: 1 bolsillo profesional";

  if(volume === "alto" || business === "mayorista" || business === "financiera"){
    title = "Contadora 2 bolsillos o clasificadora";
    reason = "Con mucho efectivo, una máquina básica se queda corta: necesitás continuidad de conteo, rechazo separado y menor interrupción.";
    bullets = ["Rechazo separado", "Mayor productividad", "Menos paradas por billete dudoso"];
    model = "Línea recomendada: 2 bolsillos / clasificadora";
  }

  if(counterfeit === "alto"){
    title = "Equipo con detección avanzada";
    reason = "Si aparecen falsos o billetes dudosos, no alcanza con contar rápido: necesitás sensores confiables y criterio técnico para calibración.";
    bullets = ["UV / MG / IR", "Menos falsos positivos", "Asesoramiento por tipo de billete"];
    model = "Línea recomendada: detección avanzada";
  }

  if(speed === "automatizar"){
    title = "Clasificadora de billetes";
    reason = "Cuando el problema no es contar, sino ordenar, separar, validar y reducir diferencias de caja, la clasificadora cambia el flujo de trabajo.";
    bullets = ["Clasificación por denominación", "Separación de dudosos", "Control de caja profesional"];
    model = "Línea recomendada: clasificadora";
  }

  out.innerHTML = `
    <span class="badge green">Recomendación</span>
    <h3>${title}</h3>
    <p>${reason}</p>
    <div class="checks">
      ${bullets.map(b => `<div class="check">${b}</div>`).join("")}
    </div>
    <p><strong>${model}</strong></p>
    <button class="btn primary" onclick="sendWhatsApp('Hola, necesito asesoramiento. Mi negocio: ${business}. Volumen: ${volume}. Falsos: ${counterfeit}. Necesidad: ${speed}.')">Enviar consulta por WhatsApp</button>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  ["business","volume","counterfeit","speed"].forEach(id => {
    const el = document.getElementById(id);
    if(el) el.addEventListener("change", recommend);
  });
  if(document.getElementById("recommendation")) recommend();
});
