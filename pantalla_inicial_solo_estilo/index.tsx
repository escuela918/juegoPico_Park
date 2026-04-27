import { View, Pressable } from "react-native";
import { useState, useEffect } from "react";
import { estilos } from "../estilos";
import { io, Socket } from "socket.io-client";

export default function PantallaEstilo() {
  const [activo, setActivo] = useState<string | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);

  const codigoSala = "sala1";
  const ip = "192.168.0.106"; // 🔥 podés cambiarlo dinámico después

  useEffect(() => {
    const s = io(`http://${ip}:3000`);

    s.on("connect", () => {
      console.log("✅ Conectado");
      s.emit("unirse_sala", codigoSala); // 🔥 CREA EL JUGADOR
    });

    setSocket(s);

    return () => {
      s.disconnect();
    };
  }, []);

  const presionar = (direccion: string) => {
    if (!socket) return;

    setActivo(direccion);

    socket.emit("input", {
      codigo: codigoSala,
      accion: direccion + "_on",
    });
  };

  const soltar = (direccion: string) => {
    if (!socket) return;

    setActivo(null);

    socket.emit("input", {
      codigo: codigoSala,
      accion: direccion + "_off",
    });
  };

  return (
    <View style={estilos.contenedorPrincipal}>
      <View style={estilos.contenedorCruz}>
        <Pressable
          onPressIn={() => presionar("arriba")}
          onPressOut={() => soltar("arriba")}
          style={[
            estilos.cuadradoBase,
            estilos.posicionArriba,
            activo === "arriba" && { backgroundColor: "#a5d8ff" },
          ]}
        />

        <Pressable
          onPressIn={() => presionar("izquierda")}
          onPressOut={() => soltar("izquierda")}
          style={[
            estilos.cuadradoBase,
            estilos.posicionIzquierda,
            activo === "izquierda" && { backgroundColor: "#a5d8ff" },
          ]}
        />

        <Pressable
          onPressIn={() => presionar("derecha")}
          onPressOut={() => soltar("derecha")}
          style={[
            estilos.cuadradoBase,
            estilos.posicionDerecha,
            activo === "derecha" && { backgroundColor: "#a5d8ff" },
          ]}
        />

        <Pressable
          onPressIn={() => presionar("abajo")}
          onPressOut={() => soltar("abajo")}
          style={[
            estilos.cuadradoBase,
            estilos.posicionAbajo,
            activo === "abajo" && { backgroundColor: "#a5d8ff" },
          ]}
        />
      </View>
    </View>
  );
}