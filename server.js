const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.static("public"));

const server = http.createServer(app);

// =====================
// SOCKET IO
// =====================
const io = new Server(server, {
  cors: {
    origin: "*",
  },
  transports: ["websocket"],
});

// =====================
// ESTADO GLOBAL
// =====================
let jugadores = {}; // { socketId: { numero, color, x, y } }

let maxJugadores = 2;

let nivelSeleccionado = "nivel1";

let estadoJuego = "lobby"; // "lobby" | "juego"

let juegoIniciado = false;

// =====================
// COLORES POR JUGADOR
// =====================
const COLORES = ["#e74c3c", "#3498db", "#2ecc71", "#f1c40f"];

// =====================
// EMITIR ESTADO
// =====================
function emitirEstado() {
  io.emit("estado_juego", {
    estado: estadoJuego,
    nivel: nivelSeleccionado,
    jugadores: Object.keys(jugadores).length,
    maxJugadores: maxJugadores,
  });
}

// =====================
// EMITIR JUGADORES
// =====================
function emitirJugadores() {
  io.emit("estado_jugadores", jugadores);
}

// =====================
// RESETEAR
// =====================
function resetJuego() {
  jugadores = {};
  maxJugadores = 2;
  nivelSeleccionado = "nivel1";
  estadoJuego = "lobby";
  juegoIniciado = false;

  console.log("🔄 juego reiniciado");

  emitirEstado();
  emitirJugadores();
}

// =====================
// SIGUIENTE NUMERO LIBRE
// =====================
function siguienteNumeroJugador() {
  const usados = Object.values(jugadores).map((j) => j.numero);

  for (let n = 1; n <= maxJugadores; n++) {
    if (!usados.includes(n)) return n;
  }

  return usados.length + 1;
}

// =====================
// INICIAR JUEGO
// =====================
function intentarIniciarJuego() {
  const total = Object.keys(jugadores).length;

  // esperar jugadores
  if (total < maxJugadores) {
    estadoJuego = "lobby";
    emitirEstado();
    return;
  }

  // ya estaba iniciado, no repetir
  if (juegoIniciado) return;

  // iniciar
  estadoJuego = "juego";
  juegoIniciado = true;

  console.log("🔥 INICIANDO:", nivelSeleccionado, "con", total, "jugadores");

  emitirEstado();
}

// =====================
// SOCKETS
// =====================
io.on("connection", (socket) => {
  console.log("🟢 conectado:", socket.id);

  // =====================
  // ESTADO INICIAL
  // =====================
  socket.emit("estado_juego", {
    estado: estadoJuego,
    nivel: nivelSeleccionado,
    jugadores: Object.keys(jugadores).length,
    maxJugadores: maxJugadores,
  });

  // =====================
  // PEDIR JUGADORES
  // =====================
  socket.on("pedir_jugadores", () => {
    socket.emit("estado_jugadores", jugadores);
  });

  // =====================
  // CONFIG JUGADORES
  // =====================
  socket.on("configurar_jugadores", (cantidad) => {
    // no cambiar si ya inició
    if (juegoIniciado) return;

    maxJugadores = cantidad;

    console.log("👥 max jugadores:", maxJugadores);

    emitirEstado();
  });

  // =====================
  // SELECCIONAR NIVEL
  // =====================
  socket.on("seleccionarNivel", (nivel) => {
    // no cambiar si ya inició
    if (juegoIniciado) return;

    console.log("🎯 NIVEL:", nivel);

    nivelSeleccionado = nivel;

    emitirEstado();
  });

  // =====================
  // JUGADOR ENTRA (desde el control / móvil)
  // =====================
  socket.on("soy_control", () => {
    // juego ya iniciado, no se puede entrar
    if (juegoIniciado) {
      socket.emit("sala_llena");
      return;
    }

    // sala llena
    if (Object.keys(jugadores).length >= maxJugadores) {
      socket.emit("sala_llena");
      return;
    }

    // evitar duplicados
    if (jugadores[socket.id]) {
      return;
    }

    // numero y color asignado segun orden de entrada
    const numero = siguienteNumeroJugador();
    const color = COLORES[(numero - 1) % COLORES.length];

    // crear jugador
    jugadores[socket.id] = {
      numero,
      color,
      x: 100 + (numero - 1) * 60,
      y: 100,
    };

    console.log(
      "👥 jugador",
      numero,
      "(",
      socket.id,
      ") - total:",
      Object.keys(jugadores).length
    );

    // confirmarle al control propio que numero le toco
    socket.emit("tu_jugador", {
      numero,
      color,
      id: socket.id,
    });

    emitirJugadores();
    emitirEstado();
    intentarIniciarJuego();
  });

  // =====================
  // MOVIMIENTO
  // =====================
  socket.on("mover", (input) => {
    if (!jugadores[socket.id]) return;

    io.emit("mover_jugador", {
      id: socket.id,
      input,
    });
  });

  // =====================
  // DISCONNECT
  // =====================
  socket.on("disconnect", () => {
    console.log("🔴 desconectado:", socket.id);

    delete jugadores[socket.id];

    const total = Object.keys(jugadores).length;

    // reset total
    if (total === 0) {
      resetJuego();
      return;
    }

    // si alguien sale mientras se jugaba, volver al lobby
    juegoIniciado = false;
    estadoJuego = "lobby";

    emitirJugadores();
    emitirEstado();
  });
});

// =====================
// START
// =====================
server.listen(3000, "0.0.0.0", () => {
  console.log("🚀 server listo");
  console.log("http://10.56.5.93:3000");
});