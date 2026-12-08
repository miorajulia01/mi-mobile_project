import { View, Pressable, Text, StyleSheet } from "react-native"

const style = StyleSheet.create({
    action:{
        width: "40%",
        aspectRatio: 1,
        borderWidth: 1,
        borderColor: "black",
        justifyContent: "center",
        alignItems: "center"
    }
})

const ActionsButtons = () => {
    return(
    <View style={style.action}>
        <Pressable>
            <Text>A</Text>
        </Pressable>
        <Pressable>
            <Text>B</Text>
        </Pressable>
    </View>
)}
export default ActionsButtons