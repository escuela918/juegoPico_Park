const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const os = require("os");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

const jugadores = {};

// 🎨 COLORES ÚNICOS
const personajesDisponibles = [
  "celeste.png",
  "amarillo.png",
  "gris.png",
  "rosa.png",
  "rosita.png",
  "verde.png",
];
// 👥 LIMITE DE JUGADORES
let maxJugadores = 2;

// 🌐 IP AUTOMÁTICA
function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name in interfaces) {
    for (const net of interfaces[name]) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }
  return "localhost";
}

// 📡 cambiar cantidad de jugadores
app.get("/set-jugadores/:num", (req, res) => {
  maxJugadores = parseInt(req.params.num);
  res.send("Max jugadores: " + maxJugadores);
});

// 📡 endpoint IP
app.get("/ip", (req, res) => {
  res.json({ ip: getLocalIP() });
});

// 🟢 SOCKET
io.on("connection", (socket) => {
  console.log("🟢 conectado:", socket.id);

  socket.on("soy_control", () => {
    if (Object.keys(jugadores).length >= maxJugadores) {
      console.log("🚫 sala llena");
      return;
    }

    const color = coloresDisponibles.shift() || "#ffffff";

    jugadores[socket.id] = {
      x: 100 + Math.random() * 300,
      y: 100,
      vx: 0,
      vy: 0,
      enSuelo: false,
      color,
      teclas: {
        arriba: false,
        izquierda: false,
        derecha: false,
      },
    };

    io.emit("estado", jugadores);
  });

  socket.on("input", (accion) => {
    const j = jugadores[socket.id];
    if (!j) return;

    if (accion === "arriba_on") j.teclas.arriba = true;
    if (accion === "arriba_off") j.teclas.arriba = false;

    if (accion === "izquierda_on") j.teclas.izquierda = true;
    if (accion === "izquierda_off") j.teclas.izquierda = false;

    if (accion === "derecha_on") j.teclas.derecha = true;
    if (accion === "derecha_off") j.teclas.derecha = false;
  });

  socket.on("disconnect", () => {
    console.log("🔴 desconectado:", socket.id);

    if (jugadores[socket.id]) {
      coloresDisponibles.push(jugadores[socket.id].color);
    }

    delete jugadores[socket.id];
    io.emit("estado", jugadores);
  });
});

// 🔁 LOOP
setInterval(() => {
  const velocidad = 4;
  const gravedad = 0.6;
  const salto = -12;

  const tamaño = 50;
  const mitad = tamaño / 2;
  const pisoY = 460;

  const lista = Object.values(jugadores);

  for (const j of lista) {
    j.vy += gravedad;

    if (j.teclas.izquierda) j.vx = -velocidad;
    else if (j.teclas.derecha) j.vx = velocidad;
    else j.vx = 0;

    if (j.teclas.arriba && j.enSuelo) {
      j.vy = salto;
      j.enSuelo = false;
    }

    j.x += j.vx;
    j.y += j.vy;

    if (j.y + mitad >= pisoY) {
      j.y = pisoY - mitad;
      j.vy = 0;
      j.enSuelo = true;
    }
  }

  io.emit("estado", jugadores);
}, 1000 / 60);

// 🚀 START
server.listen(3000, "0.0.0.0", () => {
  console.log("🚀 server listo");
  console.log("🌐 IP:", getLocalIP());
});