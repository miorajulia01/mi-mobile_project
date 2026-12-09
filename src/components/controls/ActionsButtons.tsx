import { View, Pressable, Text, StyleSheet } from "react-native";

const style = StyleSheet.create({
  action: {
    width: "50%",
    aspectRatio: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    position: "relative",
    right: 0
  },
  btn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    backgroundColor: "#ee90c1",
    borderColor: "#A78BFA",
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
  btnA: {
    marginBottom: 32,
  },
  btnB: {
    marginTop: 32,
  },
  label: {
    fontSize: 24,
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
