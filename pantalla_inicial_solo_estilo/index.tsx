import { View, Pressable } from "react-native";
import { useState } from "react";
import { estilos } from "../estilos";

export default function PantallaEstilo() {
  const [activo, setActivo] = useState<string | null>(null);

  const manejarPress = (id: string) => {
    setActivo(id);

    setTimeout(() => {
      setActivo(null);
    }, 300);
  };

  return (
    <View style={estilos.contenedorPrincipal}>
      <View style={estilos.contenedorCruz}>

        <Pressable
          onPress={() => manejarPress("arriba")}
          style={[
            estilos.cuadradoBase,
            estilos.posicionArriba,
            activo === "arriba" && { backgroundColor: "#a5d8ff" },
          ]}
        />

        <Pressable
          onPress={() => manejarPress("izquierda")}
          style={[
            estilos.cuadradoBase,
            estilos.posicionIzquierda,
            activo === "izquierda" && { backgroundColor: "#a5d8ff" },
          ]}
        />

        <Pressable
          onPress={() => manejarPress("derecha")}
          style={[
            estilos.cuadradoBase,
            estilos.posicionDerecha,
            activo === "derecha" && { backgroundColor: "#a5d8ff" },
          ]}
        />

        <Pressable
          onPress={() => manejarPress("abajo")}
          style={[
            estilos.cuadradoBase,
            estilos.posicionAbajo,
            activo === "abajo" && { backgroundColor: "#a5d8ff" },
          ]}
        />

      </View>

      <Pressable
        onPress={() => manejarPress("horizontal")}
        style={[
          estilos.tarjetaHorizontal,
          activo === "horizontal" && { backgroundColor: "#a5d8ff" },
        ]}
      />

      <Pressable
        onPress={() => manejarPress("vertical")}
        style={[
          estilos.tarjetaVertical,
          activo === "vertical" && { backgroundColor: "#a5d8ff" },
        ]}
      />

      <Pressable
        onPress={() => manejarPress("vertical2")}
        style={[
          estilos.tarjetaVertical,
          activo === "vertical2" && { backgroundColor: "#a5d8ff" },
        ]}
      />

    </View>
  );
}