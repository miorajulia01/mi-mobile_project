import { Text, View, StyleSheet } from "react-native";
import Screen from "@/components/Screen";
import Controls from "@/components/controls/Controls";

export default function Index() {
  return (
    <View style={styles.container}>
      <Screen />
      <Controls />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#DDF3FF",
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 24,
    width: "100%",
    height: "100%"
  },
});
