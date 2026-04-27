import { View, TextInput, Button, Text, Alert } from "react-native";
import { useState } from "react";
import PantallaControl from "../panatallaControl";

export default function App() {
  const [ip, setIp] = useState("");
  const [conectado, setConectado] = useState(false);

  const conectar = () => {
    if (!ip) {
      Alert.alert("Error", "Tenés que ingresar una IP");
      return;
    }

    setConectado(true);
  };

  if (conectado) {
    return <PantallaControl ip={ip} />;
  }

  return (
    <View style={{ marginTop: 100, padding: 20 }}>
      <Text>Ingresá la IP de la computadora</Text>

      <TextInput
        placeholder="Ej: 192.168.0.106"
        value={ip}
        onChangeText={setIp}
        autoCapitalize="none"
        keyboardType="numeric"
        style={{
          borderWidth: 1,
          marginVertical: 10,
          padding: 10,
        }}
      />

      <Button title="Conectar" onPress={conectar} />
    </View>
  );
}