// @ts-nocheck
import { router } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Congratulations() {
  return (
    <View style={styles.container}>

      <Image
        source={require('../assets/images/successIcon.png')}
        style={styles.icon}
      />

      <Text style={styles.header}>Congratulations</Text>

      <Text style={styles.sub}>
        Account Set Up completed
      </Text>


      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/dashboard')}
      >
        <Text style={styles.buttonText}>Dasboard</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    justifyContent: 'center',
    alignItems: 'center'
  },
  icon: {
    width: 160,
    height: 160,
    marginBottom: 30,
    resizeMode: 'contain'
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center'
  },
  sub: {
    textAlign: 'center',
    color: '#555',
    marginBottom: 15,
    width: '80%'
  },
  account: {
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 30
  },
  button: {
    backgroundColor: '#00AEEF',
    paddingVertical: 14,
    borderRadius: 8,
    width: '80%'
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600'
  }
});