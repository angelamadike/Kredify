// @ts-nocheck
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

export default function OpenAccount() {
  const router = useRouter()

  const [bvn, setBvn] = useState('')
  const [firstName, setFirstName] = useState('')
  const [surname, setSurname] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [gender, setGender] = useState('')
  const [dob, setDob] = useState('')

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.container}>

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>Back</Text>
        </TouchableOpacity>

        <Image 
          source={require('../assets/images/accountIcon.png')}
          style={styles.icon}
        />

        <Image 
          source={require('../assets/images/accountDetailsLogo.png')}
          style={styles.image}
        />

        <Text style={styles.title}>Open Bank Account</Text>

        <TextInput
          placeholder="BVN"
          style={styles.input}
          value={bvn}
          onChangeText={setBvn}
        />

        <View style={styles.row}>
          <TextInput
            placeholder="First Name"
            style={styles.halfInput}
            value={firstName}
            onChangeText={setFirstName}
          />

          <TextInput
            placeholder="Surname"
            style={styles.halfInput}
            value={surname}
            onChangeText={setSurname}
          />
        </View>

        <TextInput
          placeholder="Email Address"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <View style={styles.row}>
          <TextInput
            placeholder="Phone Number"
            style={styles.halfInput}
            value={phone}
            onChangeText={setPhone}
            keyboardType="number-pad"
          />

          <TextInput
            placeholder="Gender"
            style={styles.halfInput}
            value={gender}
            onChangeText={setGender}
          />
        </View>

        <TextInput
          placeholder="Date of Birth"
          style={styles.input}
          value={dob}
          onChangeText={setDob}
        />

        <Text style={styles.smallText}>
          By continuing, you agree to the terms and privacy policy.
        </Text>

        <TouchableOpacity 
          style={styles.button}
          onPress={() => router.push('/verifyPhoneNumer')}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  back: {
    fontSize: 16,
    marginBottom: 10
  },
  icon: {
    width: 150,
    height: 60,
    alignSelf: 'center',
    marginBottom: 10,
    resizeMode: 'contain'
  },
  image: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginBottom: 20,
    resizeMode: 'contain'
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12
  },
  halfInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    width: '48%'
  },
  smallText: {
    fontSize: 12,
    color: '#555',
    marginTop: 10,
    marginBottom: 15,
    textAlign: 'center'
  },
  button: {
    backgroundColor: '#1a73e8',
    padding: 15,
    borderRadius: 8
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16
  }
})