import React, {useState } from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'

//form validation
import * as Yup from 'yup'
import { Formik } from 'formik'
import BouncyCheckbox  from 'react-native-bouncy-checkbox'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native'
import { TextInput } from 'react-native'
import { StatusBar } from 'react-native'

const PasswordSchema = Yup.object().shape({
  passwordLength: Yup.number()
  .min(4,'should be minimum of 4 characters')
  .max(16,'should be maximum of 16 characters')
  .required('Length is required')
})

function App() {

  const [password,setPassword] = useState('')
  const [isPassGenerated,setIsPassGenerated] = useState(false)

  const [lowerCase,setLowerCase] = useState(true)
  const [upperCase,setUpperCase] = useState(false)
  const [numbers,setNumbers] = useState(false)
  const [symbols,setSymbols] = useState(false)

  const generatePasswordString = (passwordLength:number) => {
    let characters = ''

    if (lowerCase) {
      characters += 'abcdefghijklmnopqrstuvwxyz'
    }
    if (upperCase) {
      characters += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    }
    if (numbers) {
      characters += '0123456789'
    }
    if (symbols) {
      characters += '!@#$%^&*()_+'
    }

    const passwordResult = createPassword(characters,passwordLength)
    setPassword(passwordResult)
    setIsPassGenerated(true)
  }

  const createPassword = (characters:string, passwordLength:number) => {
    let result = ''
    for (let i = 0; i < passwordLength; i++) {
      const characterIndex = Math.round(Math.random() * characters.length)
      result += characters.charAt(characterIndex)
    } 
    return result
  }

  const resetPasswordState = () => {
    setPassword('')
    setIsPassGenerated(false)
    setLowerCase(true)
    setUpperCase(false)
    setNumbers(false)
    setSymbols(false)
  }

  const [randomBg,setRandomBg] = useState("#ffffff")
  const [squareBg,setSquareBg] = useState("#ffffff")
  const [circleBg,setCircleBg] = useState("#ffffff")
  const [somethingBg,setSomethingBg] = useState("#ffffff")

  const generateColor = () => {
    const hexRange = "0123456789abcdef"
    let color = "#"

    for (let i = 0; i < 6; i++) {
      color += hexRange[Math.floor(Math.random()*16)]
      
    }
    return(color)
  }

  const applyColor = () => {
    setRandomBg(generateColor())
    setSquareBg(generateColor())
    setCircleBg(generateColor())
    setSomethingBg(generateColor())
  }



    return (
      <ScrollView keyboardShouldPersistTaps="handled" >
        {/* <StatusBar style={{backgroundColor:randomBg}}/> */}
        <SafeAreaView style={[Styles.appContainer,{backgroundColor:randomBg}]}>
          <View style={Styles.formContainer} >
            <Text style={Styles.title}>Password Generator</Text>
            <Formik
       initialValues={{ passwordLength: '' }}
       validationSchema={PasswordSchema}
       onSubmit={ values =>{
        console.log(values)
        generatePasswordString(+values.passwordLength)
      }}
     >
       {({
         values,
         errors,
         touched,
         isValid,
         handleChange,
         handleSubmit,
         handleReset
         /* and other goodies */
       }) => (
         <>
          <View style={Styles.inputWrapper}>
            <View style={Styles.inputColumn}>
              <Text style={Styles.heading}>Password Length</Text>
              {touched.passwordLength && errors.passwordLength && (
                <Text style={Styles.errorText}>{errors.passwordLength}</Text>
              )}
            </View>
              <TextInput 
                style={Styles.inputStyle} 
                value={values.passwordLength}
                onChangeText={handleChange('passwordLength')}
                placeholder="Password Length (4-16)"
                keyboardType="numeric"
                />
          </View>
          <View style={Styles.inputWrapper}>
            <Text style={Styles.heading}>Include lowercase</Text>
            <BouncyCheckbox
              isChecked={lowerCase}
              onPress={() => setLowerCase(!lowerCase)}
              fillColor="#6200ee"
            />
          </View>
          <View style={Styles.inputWrapper}>
            <Text style={Styles.heading}>Include uppercase</Text>
            <BouncyCheckbox
              isChecked={upperCase}
              onPress={() => setUpperCase(!upperCase)}
              fillColor="#6200ee"
            />
          </View>
          <View style={Styles.inputWrapper}>
            <Text style={Styles.heading}>Include Numbers</Text>
            <BouncyCheckbox
              isChecked={numbers}
              onPress={() => setNumbers(!numbers)}
              fillColor="#6200ee"
            />
          </View>
          <View style={Styles.inputWrapper}>
            <Text style={Styles.heading}>Include symbols</Text>
            <BouncyCheckbox
              isChecked={symbols}
              onPress={() => setSymbols(!symbols)}
              fillColor="#6200ee"
            />
          </View>
  

          <View style={Styles.formActions}>
            <TouchableOpacity 
              disabled={!isValid}
              style={Styles.primaryBtn} 
              onPress={handleSubmit}
            >
              <Text style={Styles.primaryBtnTxt}>Generate Password</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={Styles.secondaryBtn} 
              onPress={() => {
                handleReset()
                resetPasswordState()
              }}
            >
              <Text style={Styles.secondaryBtnTxt} >Reset</Text>
            </TouchableOpacity>
          </View>
         </>
       )}
            </Formik>
          </View>
          {isPassGenerated ? (
            <View style={[Styles.card,Styles.cardElevated]}>
              <Text style={Styles.subTitle}>Result:</Text>
              <Text style={Styles.description}>Long press to copy</Text>
              <Text selectable={true} style={Styles.generatedPassword}>{password}</Text>
            </View>
          ):(
            <Text style={Styles.loadingPassTxt}>Generating...</Text>
          )}

          <View style={Styles.bgChangerCard}>
            <TouchableOpacity style={Styles.actionBtn} onPress={applyColor}>
              <Text>Change Random Background</Text>
            </TouchableOpacity>
          </View>

          <View style={Styles.shapeContainer}>
            <View style={[Styles.square,{backgroundColor: squareBg}]}></View>
            <View style={[Styles.circle,{backgroundColor:circleBg}]}></View>
            <View style={[Styles.something,{backgroundColor:somethingBg}]}></View>
          </View>
        </SafeAreaView>
      </ScrollView> 
    )
}

const Styles = StyleSheet.create({
  appContainer: {
    flex: 1,
  },
  formContainer: {
    margin: 16,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
    color: '#1f1f1f',
  },
  inputWrapper: {
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputColumn: {
    flex: 1,
  },
  heading: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 8,
    color: '#333333',
  },
  errorText: {
    fontSize: 12,
    color: '#ff4444',
    marginBottom: 8,
  },
  inputStyle: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 12,
    fontSize: 16,
    color: '#1f1f1f',
    backgroundColor: '#fafafa',
  },
  formActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  primaryBtn: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 6,
    backgroundColor: '#6200ee',
    alignItems: 'center',
  },
  primaryBtnTxt: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryBtn: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#6200ee',
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  secondaryBtnTxt: {
    color: '#6200ee',
    fontSize: 16,
    fontWeight: '600',
  },
  card: {
    margin: 16,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#ffffff',
  },
  cardElevated: {
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  subTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    color: '#1f1f1f',
  },
  description: {
    fontSize: 13,
    color: '#999999',
    marginBottom: 12,
  },
  generatedPassword: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    color: '#6200ee',
    padding: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 6,
    letterSpacing: 1,
  },
  loadingPassTxt: {
    fontSize: 16,
    color: '#999999',
    textAlign: 'center',
    marginTop: 20,
    fontStyle: 'italic',
  },
  bgChangerCard:{
    flex : 1,
    alignItems: "center",
    justifyContent : "center"
  },
  actionBtn:{
    borderRadius:5,
    padding:5,
    marginBottom:10,
    backgroundColor:"#ffffff"
  },
  shapeContainer:{
    flexDirection:"row",
    justifyContent:"space-evenly",
    padding:8,

  },
  circle:{
    height:40,
    width:40,
    borderRadius:20
  },
  square:{
    height:40,
    width:40 
  },
  something:{
    height:40,
    width:40,
    borderTopRightRadius:20,
    borderTopLeftRadius:20,
  }

})
export default App;
