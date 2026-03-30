// @ts-nocheck
import { router } from 'expo-router';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ProofOfAddress() {
  const [showState, setShowState] = useState(false);
  const [selectedState, setSelectedState] = useState('');

  const [showCity, setShowCity] = useState(false);
  const [selectedCity, setSelectedCity] = useState('');

  const [showDoc, setShowDoc] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>Back</Text>
      </TouchableOpacity>

      <Image
        source={require('../assets/images/proofOfAddressIcon.png')}
        style={styles.Icon}
      />

      <Image
        source={require('../assets/images/proofOfAddressLogo.png')}
        style={styles.Logo}
      />

      <Text style={styles.header}>Upload Proof Of Address</Text>

      <Text style={styles.sub}>
        This will help confirm that you are the one running this account
      </Text>

      <TextInput
        placeholder="Residential Address"
        style={styles.input}
      />

      {/* STATE DROPDOWN */}
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setShowState(!showState)}
      >
        <Text>{selectedState || "State"}</Text>
      </TouchableOpacity>

      {showState && (
        <View style={styles.dropdownList}>
          <TouchableOpacity onPress={() => { setSelectedState('Rivers'); setShowState(false); }}>
            <Text style={styles.option}>Lagos</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => { setSelectedState('Lagos'); setShowState(false); }}>
            <Text style={styles.option}>Abuja</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* CITY AND POSTAL CODE */}
      <View style={styles.row}>
        
        {/* CITY DROPDOWN */}
        <View style={{ flex: 1 }}>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowCity(!showCity)}
          >
            <Text>{selectedCity || "City"}</Text>
          </TouchableOpacity>

          {showCity && (
            <View style={styles.dropdownList}>
              <TouchableOpacity onPress={() => { setSelectedCity('Port Harcourt'); setShowCity(false); }}>
                <Text style={styles.option}>Ikeja</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => { setSelectedCity('Omokwu'); setShowCity(false); }}>
                <Text style={styles.option}>Garki</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <TextInput
          placeholder="Postal Code"
          style={styles.inputHalf}
        />
      </View>

      <Text style={styles.label}>Select Proof of Address Document type</Text>

      {/* DOCUMENT DROPDOWN */}
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setShowDoc(!showDoc)}
      >
        <Text>{selectedDoc || "Bank Statement"}</Text>
      </TouchableOpacity>

      {showDoc && (
        <View style={styles.dropdownList}>
          <TouchableOpacity onPress={() => { setSelectedDoc('Bank Statement'); setShowDoc(false); }}>
            <Text style={styles.option}>Bank Statement</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => { setSelectedDoc('Utility Bill'); setShowDoc(false); }}>
            <Text style={styles.option}>Utility Bill</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* UPLOAD BOX */}
      <View style={styles.uploadBox}>
        <Text>Proof of Address</Text>
        <Image
          source={require('../assets/images/update.png')}
          style={styles.uploadIcon}
        />
      </View>

      <Text style={styles.note}>
        Acceptable Utility Bill or Bank Statement must be within 6 months
      </Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/success')}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.later}>Do this Later</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 50
  },
  back: {
    fontSize: 16,
    marginBottom: 10
  },
  Icon: {
    width: 120,
    height: 40,
    alignSelf: 'center',
    marginBottom: 20
  },
  Logo: {
    width: 200,
    height: 160,
    alignSelf: 'center',
    marginBottom: 20
  },
  header: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8
  },
  sub: {
    textAlign: 'center',
    color: '#777',
    marginBottom: 25
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 14,
    marginBottom: 20
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 14,
    marginBottom: 10
  },
  dropdownList: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 15
  },
  option: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20
  },
  inputHalf: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 14
  },
  label: {
    marginBottom: 5
  },
  uploadBox: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    paddingVertical: 35,
    alignItems: 'center',
    marginBottom: 10
  },
  update: {
    width: 40,
    height: 40,
    marginTop: 10
  },
  note: {
    color: '#777',
    fontSize: 12,
    marginBottom: 25
  },
  button: {
    backgroundColor: '#00AEEF',
    paddingVertical: 14,
    borderRadius: 8,
    marginBottom: 10
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600'
  },
  later: {
    textAlign: 'center',
    color: '#00AEEF',
    marginTop: 10
  }
});