// El canal entrega el último precio del par BTC/USDT en cada evento.
const ws = new WebSocket("wss://stream.binance.com:9443/ws/btcusdt@ticker");
const estado = document.getElementById("connection-status");
const precio = document.getElementById("bitcoin-price");
const aviso = document.getElementById("error-message");
const formato = new Intl.NumberFormat("es-ES", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
let anterior = null;

function actualizarEstado(texto, clase) {
  estado.textContent = texto;
  estado.className = "status-value " + clase;
}

ws.onopen = () => actualizarEstado("Conectado", "connected");
ws.onmessage = ({ data }) => {
  try {
    const evento = JSON.parse(data);
    if (evento.e !== "24hrTicker") return;
    const valor = Number(evento.c);
    if (!Number.isFinite(valor) || valor <= 0) return;

    const cambio = anterior === null ? 0 : valor - anterior;
    const indicador = cambio > 0 ? "↑ " : cambio < 0 ? "↓ " : "";
    precio.className = cambio > 0 ? "price up" : cambio < 0 ? "price down" : "price";
    precio.textContent = indicador + formato.format(valor) + " USDT";
    anterior = valor;
    aviso.textContent = "";
  } catch {
    aviso.textContent = "El mensaje recibido no se pudo leer.";
  }
};

ws.onerror = () => {
  actualizarEstado("Error", "error");
  aviso.textContent = "No se ha podido conectar con Binance.";
};

ws.onclose = () => {
  actualizarEstado("Desconectado", "disconnected");
  precio.textContent = "Sin datos en directo";
  aviso.textContent = "Recarga la página para volver a conectar.";
};
