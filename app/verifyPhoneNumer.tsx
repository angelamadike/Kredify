// @ts-nocheck
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

export default function VerifyOtp() {
  const router = useRouter()

  const [otp, setOtp] = useState(['', '', '', '', '', ''])

  const handleOtpChange = (text, index) => {
    const updated = [...otp]
    updated[index] = text
    setOtp(updated)
  }

  return (
    <View style={styles.container}>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>Back</Text>
      </TouchableOpacity>

      <Image
        source={require('../assets/images/verifyIcon.png')}
        style={styles.icon}
      />

      <Image
        source={require('../assets/images/verifyLogo.png')}
        style={styles.image}
      />

      <Text style={styles.title}>Verify Phone Number</Text>

      <Text style={styles.subText}>
        A six digit code has been sent to your registered mobile number.
      </Text>

      <Text style={styles.smallLabel}>Enter the code to continue.</Text>

      <View style={styles.otpRow}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            value={digit}
            onChangeText={(text) => handleOtpChange(text, index)}
            maxLength={1}
            keyboardType="number-pad"
            style={styles.otpBox}
          />
        ))}
      </View>

      <View style={styles.resendRow}>
        <Text style={styles.resendText}>Resend OTP</Text>
        <Text style={styles.timer}>00:59</Text>
      </View>

       <TouchableOpacity 
         style={styles.button}
         onPress={() => router.push('/idDocuments')}
       >
         <Text style={styles.buttonText}>Next</Text>
       </TouchableOpacity>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  back: {
    fontSize: 16,
    marginBottom: 10
  },
  icon: {
    width: 200,
    height: 60,
    alignSelf: 'center',
    marginBottom: 10,
    resizeMode: 'contain'
  },
  image: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginBottom: 15,
    resizeMode: 'contain'
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8
  },
  subText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#555',
    marginBottom: 5
  },
  smallLabel: {
    fontSize: 13,
    textAlign: 'center',
    color: '#555',
    marginBottom: 20
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  otpBox: {
    width: 45,
    height: 45,
    borderWidth: 1,
    borderColor: '#ddd',
    textAlign: 'center',
    fontSize: 18,
    borderRadius: 8
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25
  },
  resendText: {
    fontSize: 14,
    color: '#333'
  },
  timer: {
    fontSize: 14,
    color: 'red'
  },
  button: {
    backgroundColor: '#1a73e8',
    padding: 15,
    borderRadius: 8
  },
  buttonText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 16
  }
})