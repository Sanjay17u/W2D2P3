import React, { useState } from 'react'
import { TextInput, View, StyleSheet, Button, Text } from 'react-native'


function App() {

  const [text, setText] = useState('')
  const min = text.length < 6
  const med = text.length >= 6 && text.length < 10
  const max = text.length >= 10

  
  const inputHandler = (e: any) => {
    setText(e)
    console.log(e)
  }


  return (
    <>
      <View style={styles.container}>
        <TextInput secureTextEntry={true} onChangeText={inputHandler} value={text} style={styles.mainInput} />
        {text.length === 0 ? '' : min ? <Text style={styles.min}>❌ Weak Password</Text> : med ?  <Text style={styles.med}>⚠️ Medium Password</Text> : max ? <Text style={styles.max}>✅ Strong Password</Text> : ""}
        <Button disabled={max ? false : true} title='Submit' />
      </View>
    </>
  )
}

export default App



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center'
  },

  mainInput: {
    color: 'white',
    width: '80%',
    borderWidth: 1,
    borderColor: 'gray',
    marginBottom: 20
  },


  min: {
    color: 'red',
    fontWeight: '800',
    fontSize: 20,
    marginVertical: 20
  },

  med: {
    color: 'yellow',
    fontWeight: '800',
    fontSize: 20,
    marginVertical: 20
  },

  max: {
    color: 'green',
    fontWeight: '800',
    fontSize: 20,
    marginVertical: 20
  },
})