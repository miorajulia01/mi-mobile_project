import { View , StyleSheet} from "react-native"
import DirectionButtons from "./DirectionButtons"

const style = StyleSheet.create({
    control: {
        flex: 1,
        marginTop: 30,
        borderWidth: 1.5,
        borderColor: "#A78BFA",
        width: "90%"
    
    }
})

const Controls = () => {
    return (
        <View style={style.control}>
            <DirectionButtons />
        </View>
    )
}

export default Controls