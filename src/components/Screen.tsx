import { View, Text, Pressable, StyleSheet  } from "react-native";


const style = StyleSheet.create({
    screen: {
        backgroundColor: 'black',
        flex: 1,
        alignItems: 'center'
    }

})

export default function Screen (){
    return(
        <View style={style.screen}></View>
    )
}
