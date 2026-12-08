import { View, Pressable, Text, StyleSheet } from "react-native";

const style = StyleSheet.create({
  action: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: "black",
    padding: 10,
  },
});

const ActionsButtons = () => {
  return (
    <View style={style.action}>
      <Pressable>
        <Text>A</Text>
      </Pressable>
      <Pressable>
        <Text>B</Text>
      </Pressable>
    </View>
  );
};
export default ActionsButtons;
