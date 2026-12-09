import { Pressable, StyleSheet, Text, View } from "react-native";

const style = StyleSheet.create({
  padContainer: {
    width: 138,
    height: 138,
    position: "relative",
  },
  VerticalDirection: {
    width: 42,
    height: 48,
    borderWidth: 3,
    borderColor: "#8B5CF6",
    backgroundColor: "#DDD6FE",
    borderRadius: 8,
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  HorizontalDirection: {
    width: 48,
    height: 42,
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
    <Pressable style={{ ...style.VerticalDirection, top: 0, left: 48 }}>
      <Text style={style.label}>⬆️</Text>
    </Pressable>
    <Pressable style={{ ...style.HorizontalDirection, top: 48, left: 0 }}>
      <Text style={style.label}>⬅️</Text>
    </Pressable>
    <Pressable style={{ ...style.HorizontalDirection, top: 48, left: 90 }}>
      <Text style={style.label}>➡️</Text>
    </Pressable>
    <Pressable style={{ ...style.VerticalDirection, top: 90, left: 48 }}>
      <Text style={style.label}>⬇️</Text>
    </Pressable>
  </View>
);

export default DirectionButtons;