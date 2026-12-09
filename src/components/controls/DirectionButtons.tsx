import { Pressable, StyleSheet, Text, View } from "react-native";

const style = StyleSheet.create({
  padContainer: {
    width: 168,
    height: 168,
    position: "relative",
  },
  VerticalDirection: {
    width: 52,
    height: 58,
    borderWidth: 3,
    borderColor: "#8B5CF6",
    backgroundColor: "#DDD6FE",
    borderRadius: 8,
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  HorizontalDirection: {
    width: 58,
    height: 52,
    borderWidth: 3,
    borderColor: "#8B5CF6",
    backgroundColor: "#DDD6FE",
    borderRadius: 8,
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#4C1D95",
  },
});

const DirectionButtons = () => (
  <View style={style.padContainer}>
    <Pressable style={{ ...style.VerticalDirection, top: 0, left: 58 }}>
      <Text style={style.label}>⬆️</Text>
    </Pressable>
    <Pressable style={{ ...style.HorizontalDirection, top: 58, left: 0 }}>
      <Text style={style.label}>⬅️</Text>
    </Pressable>
    <Pressable style={{ ...style.HorizontalDirection, top: 58, left: 110 }}>
      <Text style={style.label}>➡️</Text>
    </Pressable>
    <Pressable style={{ ...style.VerticalDirection, top: 110, left: 58 }}>
      <Text style={style.label}>⬇️</Text>
    </Pressable>
  </View>
);

export default DirectionButtons;