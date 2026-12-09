import { View, Pressable, Text, StyleSheet } from "react-native";

const style = StyleSheet.create({
  action: {
    width: "40%",
    aspectRatio: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "black",
    position: "relative",
    right: 0
  },
  btn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
    backgroundColor: "#ee90c1",
    borderColor: "#A78BFA",
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
  btnA: {
    marginBottom: 18,
  },
  btnB: {
    marginTop: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#5B4B8A",
  },
});

const ActionsButtons = () => {
  return (
    <View style={style.action}>
      <Pressable style={[style.btn, style.btnB]}>
        <Text style={style.label}>B</Text>
      </Pressable>
      <Pressable style={[style.btn, style.btnA]}>
        <Text style={style.label}>A</Text>
      </Pressable>
    </View>
  );
};
export default ActionsButtons;
