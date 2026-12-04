// React Native
import {View,Text,StyleSheet} from "react-native"

export const CustomScreen = ({children,pad=true}) =>{
    return(
        <>
        <View style={[styles.container,pad && {padding:16}]}>
            {children}
        </View>
        </>
    )
}

const styles=StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"#fff",
        width:"100%",
        paddingVertical:16
    }
})