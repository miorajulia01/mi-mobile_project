import { View, StyleSheet } from "react-native";
import DirectionButtons from "./DirectionButtons";
import ActionsButtons from "./ActionsButtons";
import MenuButtons from "./MenuButtons";

const style = StyleSheet.create({
  control: {
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    display: "flex",
    marginTop: 40,
    width: "90%",
    height: "auto",
    gap: 45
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
    width: "80%",
    height: "50%"
  }
});

const Controls = () => {
  return (
    <View style={style.control}>
      <View style={style.command}>
        <DirectionButtons />
        <ActionsButtons />
      </View>
      <View style={style.menu}>
        <MenuButtons />
      </View>
    </View>
  );
};

export default Controls;
