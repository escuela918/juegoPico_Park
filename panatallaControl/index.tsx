import { View, Pressable } from "react-native";
import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

export default function PantallaControl({ ip }: { ip: string }) {
  const socketRef = useRef<any>(null);
  const [activo, setActivo] = useState<string | null>(null);
useEffect(() => {
  if (!ip) return; // ✅ SOLO return vacío

  const socket = io(`http://${ip}:3000`);

  socket.on("connect", () => {
    console.log("✅ conectado al server");

    socket.emit("soy_control"); // 🔥 importante
  });

  socketRef.current = socket;

  return () => {
    socket.disconnect(); // ✅ cleanup válido
  };
}, [ip]);


  const presionar = (dir: string) => {
    setActivo(dir);
    socketRef.current?.emit("input", dir + "_on");
  };

  const soltar = (dir: string) => {
    setActivo(null);
    socketRef.current?.emit("input", dir + "_off");
  };

  const btn = (dir: string) => (
    <Pressable
      onPressIn={() => presionar(dir)}
      onPressOut={() => soltar(dir)}
      style={{
        width: 70,
        height: 70,
        margin: 5,
        backgroundColor: activo === dir ? "blue" : "gray",
      }}
    />
  );

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      {btn("arriba")}
      <View style={{ flexDirection: "row" }}>
        {btn("izquierda")}
        {btn("derecha")}
      </View>
      {btn("abajo")}
    </View>
  );
}