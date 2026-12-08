import { Pressable, StyleSheet, Text, View } from "react-native";

const style = StyleSheet.create({
  padContainer: {
    width: 140,
    height: 140,
    position: "relative"
  },

  VerticalDirection: {
    width: 20,
    height: 60,
    borderWidth: 1,
    borderColor: "black",
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  HorizontalDirection: {
    width: 60,
    height: 20,
    borderWidth: 1,
    borderBlockColor: "black",
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
});

const DirectionButtons = () => (
  <View>
    <Pressable
      style={{
        ...style.VerticalDirection,
        top: 0,
        left: 60,
        width: 20,
        height: 60,
      }}
    >
      <Text>U</Text>
    </Pressable>
    <Pressable
      style={{
        ...style.HorizontalDirection,
        top: 60,
        left: 0,
        width: 60,
        height: 20,
      }}
    >
      <Text>L</Text>
    </Pressable>
    <Pressable
      style={{
        ...style.HorizontalDirection,
        top: 60,
        left: 80,
        width: 60,
        height: 20,
      }}
    >
      <Text>R</Text>
    </Pressable>
    <Pressable
      style={{
        ...style.VerticalDirection,
        top: 80,
        left: 60,
        width: 20,
        height: 60,
      }}
    >
      <Text>D</Text>
    </Pressable>
  </View>
);

export default DirectionButtons;
