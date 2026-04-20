import { View } from "react-native";

type Props = {
  x: number;
  y: number;
};

export default function Personaje({ x, y }: Props) {
  return (
    <View
      style={{
        position: "absolute",
        width: 50,
        height: 50,
        backgroundColor: "red",
        transform: [
          { translateX: x },
          { translateY: y },
        ],
      }}
    />
  );
}