import { View, Pressable, Text, StyleSheet } from "react-native";

const style = StyleSheet.create({
  action: {
    width: "40%",
    aspectRatio: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    borderWidth: 1,
    borderColor: "black",
  },
  btn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "black",
    alignItems: "center",
    justifyContent: "center",
  },
});

const ActionsButtons = () => {
  return (
    <View style={style.action}>
      <Pressable style={style.btn}>
        <Text>B</Text>
      </Pressable>
      <Pressable style={style.btn}>
        <Text>A</Text>
      </Pressable>
    </View>
  );
};
export default ActionsButtons;
