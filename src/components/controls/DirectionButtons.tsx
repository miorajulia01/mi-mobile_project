import { Pressable, Text, View, StyleSheet } from "react-native";

const style = StyleSheet.create({
    VerticalDirection: {
        width: 20,
        height: 50,
        borderColor: 'black'
    },
    HorizontalDirection: {
        width: 50,
        height: 20,
        borderBlockColor: "black"
    }

})

const DirectionButtons = () => (
  <View>
    <Pressable>
      <Text>U</Text>
    </Pressable>
    <Pressable>
      <Text>L</Text>
    </Pressable>
    <Pressable>
      <Text>R</Text>
    </Pressable>
    <Pressable>
      <Text>D</Text>
    </Pressable>
  </View>
);

export default DirectionButtons;
