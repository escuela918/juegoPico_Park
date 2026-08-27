import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  View,
  Pressable,
} from "react-native";

import {
  io,
  Socket,
} from "socket.io-client";

// =========================
// TYPES
// =========================
type Props = {
  ip: string;
};

export default function PantallaControl({
  ip,
}: Props) {

  const socketRef =
    useRef<Socket | null>(
      null
    );

  const intervalRef =
  useRef<any>(null);

  const [activo, setActivo] =
    useState<string | null>(
      null
    );

  // =========================
  // SOCKET
  // =========================
  useEffect(() => {

    if (!ip) return;

    const socket =
      io(`http://${ip}:3000`);

    socket.on(
      "connect",
      () => {

        console.log(
          "✅ conectado"
        );

        socket.emit(
          "soy_control"
        );

      }
    );

    socketRef.current =
      socket;

    return () => {

      socket.disconnect();

    };

  }, [ip]);

  // =========================
  // ENVIAR MOVIMIENTO
  // =========================
  const mover = (
    x: number,
    y: number
  ) => {

    socketRef.current?.emit(
      "mover",
      {
        x,
        y,
      }
    );

  };

  // =========================
  // PRESIONAR
  // =========================
  const presionar = (
    dir: string
  ) => {

    setActivo(dir);

    let x = 0;
    let y = 0;

    // izquierda
    if (
      dir === "izquierda"
    ) x = -1;

    // derecha
    if (
      dir === "derecha"
    ) x = 1;

    // arriba
    if (
      dir === "arriba"
    ) y = -1;

    // abajo
    if (
      dir === "abajo"
    ) y = 1;

    // enviar continuamente
    intervalRef.current =
      setInterval(() => {

        mover(x, y);

      }, 16);

  };

  // =========================
  // SOLTAR
  // =========================
  const soltar = () => {

    setActivo(null);

    mover(0, 0);

    if (
      intervalRef.current
    ) {

      clearInterval(
        intervalRef.current
      );

    }

  };

  // =========================
  // BOTÓN
  // =========================
  const boton = (
    dir: string
  ) => (

    <Pressable
      onPressIn={() =>
        presionar(dir)
      }

      onPressOut={() =>
        soltar()
      }

      style={{
        width: 90,
        height: 90,

        backgroundColor:
          activo === dir
            ? "blue"
            : "gray",

        borderRadius: 20,
      }}
    />

  );

  // =========================
  // RENDER
  // =========================
  return (

    <View
      style={{
        flex: 1,

        justifyContent:
          "center",

        alignItems:
          "center",

        backgroundColor:
          "#111",
      }}
    >

      {/* ARRIBA */}
      {boton("arriba")}

      {/* MEDIO */}
      <View
        style={{
          flexDirection:
            "row",

          marginVertical: 20,
        }}
      >

        {boton("izquierda")}

        <View
          style={{
            width: 20,
          }}
        />

        {boton("derecha")}

      </View>

      {/* ABAJO */}
      {boton("abajo")}

    </View>

  );

}