import { View , StyleSheet} from "react-native"

const style = StyleSheet.create({
    control: {
        flex: 1,
        marginTop: 20,
        borderWidth: 1.5,
        borderColor: "#A78BFA",
        width: "90%"
    
    }
})

const Controls = () => {
    return (
        <View style={style.control}>
        </View>
    )
}

export default Controls