import { View, StyleSheet } from "react-native";
import DirectionButtons from "./DirectionButtons";
import ActionsButtons from "./ActionsButtons";

const style = StyleSheet.create({
  control: {
    //flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    display: "flex",
    marginTop: 30,
    borderWidth: 1.5,
    borderColor: "#A78BFA",
    width: "85%",
    paddingHorizontal: 6,
    paddingVertical: 8
  },
  command: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%"
  },
  menu:{
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "black",
    width: "50%",
    height: "20%"
  }
});

const Controls = () => {
  return (
    <View style={style.control}>
      <View style={style.command}>
        <DirectionButtons />
        <ActionsButtons />
      </View>
      <View style={style.menu}></View>
    </View>
  );
};

export default Controls;
