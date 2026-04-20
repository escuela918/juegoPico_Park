import { StyleSheet } from "react-native";

export const estilos = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
    backgroundColor:"white",
    alignItems: "center",
    justifyContent: "center",
  },

  textoEstadoConexion: {
    fontSize: 28,
    marginBottom: 20,
  },

  contenedorCruz: {
    width: 200,
    height: 200,
    position: "relative",
    marginBottom: 40,
  },

  cuadradoBase: {
    width: 70,
    height: 70,
    borderWidth: 3,
    borderRadius: 15,
    position: "absolute",
  },

  posicionArriba: {
    top: 0,
    left: 65,
  },

  posicionIzquierda: {
    top: 65,
    left: 0,
  },

  posicionDerecha: {
    top: 65,
    right: 0,
  },

  posicionAbajo: {
    bottom: 0,
    left: 65,
  },

  filaTarjetasVerticales: {
    flexDirection: 'row-reverse',
    gap: 20,
  },

  tarjetaVertical: {
    width: 200,
    height: 120,
    borderWidth: 3,
    borderRadius: 20,
    marginTop:20,
  },

  tarjetaHorizontal: {
    width: 60,
    height: 200,
    borderWidth: 3,
    borderRadius: 200,
    marginTop: -20,
    
  },
});