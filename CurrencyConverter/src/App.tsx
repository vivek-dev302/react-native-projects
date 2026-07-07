import { StatusBar, StyleSheet, useColorScheme, View,Text,TouchableOpacity,FlatList, TextInput, Pressable } from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import React, { useState } from 'react';

import { currencyByRupee } from './constants';
import CurrencyBtn from './components/CurrencyBtn';
import Snackbar from 'react-native-snackbar';




function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [inputvalue, setInputvalue] = useState('1');
  const [resultvalue, setResultvalue] = useState('');
  const [targetCurrency, setTargetCurrency] = useState('');

  const buttonPressed = (targetValue: Currency) => {
    if (inputvalue === '' ) {
      return Snackbar.show({
        text: 'Please enter a valid amount',
        backgroundColor: '#EA4C46',
        duration: Snackbar.LENGTH_SHORT,
      });
    }

      const inputAmount = parseFloat(inputvalue);
      if (isNaN(inputAmount)) {
        return Snackbar.show({
          text: 'Please enter a valid number',
          backgroundColor: '#EA4C46',
          duration: Snackbar.LENGTH_SHORT,
        });
      }
      const convertedAmount = inputAmount * targetValue.value;
      const result = `${targetValue.symbol} ${convertedAmount.toFixed(4)}`;
      setResultvalue(result);
      setTargetCurrency(targetValue.name);
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        <View style={styles.topContainer}>
          <View style={styles.rupeesContainer}>
            <Text style={styles.resultTxt}>₹</Text>
            <TextInput 
              maxLength={14}
              value={inputvalue}
              clearButtonMode='always'
              onChangeText={setInputvalue}
              keyboardType='numeric'
              placeholder='Enter amount in rupee'
              style={styles.inputAmountField}
             />
          </View>
          {resultvalue && (
            <Text style={styles.resultTxt}>{`${targetCurrency} : ${resultvalue}`}</Text>
          )}
        </View>
        <View style={styles.bottomContainer}>
          <FlatList
          numColumns={3}
          data={currencyByRupee}
          keyExtractor={item => item.name}
          renderItem={({item}) => (
            <Pressable
            style={[styles.button,
              targetCurrency === item.name && styles.selected
            ]}
            onPress={()=> buttonPressed(item)}
            >
              <CurrencyBtn name={item.name} flag={item.flag} />
            </Pressable>
          )}
          />
        </View>
      </View>
      
      
    </SafeAreaProvider>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#515151',
  },
  topContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  resultTxt: {
    fontSize: 32,
    color: '#000000',
    fontWeight: '800',
  },
  rupee: {
    marginRight: 8,

    fontSize: 22,
    color: '#000000',
    fontWeight: '800',
  },
  rupeesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputAmountField: {
    height: 40,
    width: 200,
    padding: 8,
    borderWidth: 1,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  bottomContainer: {
    flex: 3,
  },
  button: {
    flex: 1,

    margin: 12,
    height: 60,

    borderRadius: 12,
    backgroundColor: '#fff',
    elevation: 2,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowColor: '#333',
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  selected: {
    backgroundColor: '#ffeaa7',
  },
});


export default App;
