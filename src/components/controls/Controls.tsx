import { View, StyleSheet } from "react-native";
import DirectionButtons from "./DirectionButtons";
import ActionsButtons from "./ActionsButtons";

const style = StyleSheet.create({
  control: {
    flex: 1,
    justifyContent: "space-between",
    display: "flex",
    marginTop: 30,
    borderWidth: 1.5,
    borderColor: "#A78BFA",
    width: "90%"
  },
  command: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%"
  }
});

const Controls = () => {
  return (
    <View style={style.control}>
      <View style={style.command}>
        <DirectionButtons />
        <ActionsButtons />
      </View>

    </View>
  );
};

export default Controls;
