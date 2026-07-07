

import { StatusBar, StyleSheet, useColorScheme, View , Text , Image, ImageSourcePropType, Pressable } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

import { JSX, PropsWithChildren } from 'react';
import { useState } from 'react';

import one from '../assets/one.png';
import two from '../assets/two.png';
import three from '../assets/three.png';
import four from '../assets/four.png';
import five from '../assets/five.png';
import six from '../assets/six.png';

import ReactNativeHapticFeedback from "react-native-haptic-feedback";

// Optional configuration
const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

type DiceProps = PropsWithChildren<{
  imageUrl: ImageSourcePropType;
}>;

const Dice = ({imageUrl}: DiceProps):JSX.Element => {
  return(
    <View>
      <Image
        style={styles.diceImage}
        source={imageUrl}
      />
    </View>
  )
}



function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [diceImage, setDiceImage] =  useState<ImageSourcePropType>(one);

  const rollDiceOnTap = () => {
  let randomNumber = Math.floor(Math.random() * 6) + 1;

  switch(randomNumber){
    case 1:
      setDiceImage(one);
      break;
    case 2:
      setDiceImage(two);
      break;
    case 3:
      setDiceImage(three);
      break;
    case 4:
      setDiceImage(four);
      break;
    case 5:
      setDiceImage(five);
      break;
    case 6:
      setDiceImage(six);
      break;
    default:
      setDiceImage(one);
      break;
    }
    ReactNativeHapticFeedback.trigger("impactLight", options);

  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        <Dice imageUrl={diceImage}/>
        <Pressable onPress={rollDiceOnTap} >
          <Text style={styles.rollDiceBtnText}>Roll the Dice</Text>
        </Pressable>
      </View>
    </SafeAreaProvider>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5FCFF',
  },
  diceContainer: {
  },
  diceImage:{
    margin:20,
    width:200,
    height:200,
    borderRadius:8
  },
  rollDiceBtnText:{
    paddingVertical:10,
    paddingHorizontal:20,
    fontSize:20,
    borderWidth:2,
    borderRadius:8,
    borderColor:'#20232a',
    fontWeight:'bold',
  }
});

export default App;
