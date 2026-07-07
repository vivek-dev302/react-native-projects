import React from 'react'
import type { JSX, PropsWithChildren } from 'react'
import { View , Text,StyleSheet } from "react-native";

type CurrencyBtnProps = PropsWithChildren<{
    name:string;
    flag:string;
}>

const CurrencyBtn = (props:CurrencyBtnProps):JSX.Element => { 
  return (
    <View style={styles.buttonContainer}>
        <Text style={styles.flag} >{props.flag}</Text>
        <Text style={styles.country}>{props.name}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    buttonContainer:{
        alignItems:"center"
    },
    flag:{
        fontSize:28,
        color:"#ffffff",
        marginBottom:4
    },
    country:{
        fontSize:14,
        color:"#2d3436"
    }

})

export default CurrencyBtn;
