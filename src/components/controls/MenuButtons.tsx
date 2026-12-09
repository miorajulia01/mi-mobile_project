import { View, Text, StyleSheet, Pressable } from "react-native";

const style = StyleSheet.create({
  menuContains: {
    flexDirection: "row",
    alignItems: "center",
    gap: 48,
  },
  buttonGroup: {
    alignItems: "center",
    gap: 8,
  },
  pill: {
    width: 90,
    height: 28,
    borderRadius: 999,
    backgroundColor: "#E9E0FF",
    borderWidth: 4,
    borderColor: "#A78BFA",
    transform: [{ rotate: "-18deg" }],
  },
  label: {
    fontSize: 30,
    fontWeight: "bold",
    letterSpacing: 2,
    color: "#00000",
    fontFamily: "monospace"
  },
});

export const MenuButtons = () => {
  return (
<View style={style.menuContains}>
    <View style={style.buttonGroup}>
      <Pressable style={style.pill} />
      <Text style={style.label}>SELECT</Text>
    </View>
    <View style={style.buttonGroup}>
      <Pressable style={style.pill} />
      <Text style={style.label}>START</Text>
    </View>
  </View>
  );
};

export default MenuButtons;
