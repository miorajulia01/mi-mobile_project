import { View, StyleSheet  } from "react-native";


const style = StyleSheet.create({
    screen: {
        marginTop: 5,
        backgroundColor: 'black',
        display: 'flex',
        justifyContent: 'center',
        width: "85%",
        aspectRatio: 1.2,
        borderWidth: 10,
        borderColor: "#A78BFA", 
        borderStyle: "solid",
        borderRadius: 12
    }
})

export default function Screen (){
    return(
        <View style={style.screen}>

        </View>
    )
}
