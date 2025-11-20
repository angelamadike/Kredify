// @ts-nocheck
import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function IdentityDocument() {
  const [docType, setDocType] = useState('');
  const [showModal, setShowModal] = useState(false);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>Back</Text>
      </TouchableOpacity>

      <Image
        source={require('../assets/images/idDocumentIcon.png')}
        style={styles.icon}
      />

      <Image 
        source={require('../assets/images/idDocumentLogo.png')}
        style={styles.Image}
      />

      <Text style={styles.header}>Upload Identity Document</Text>

      <Text style={styles.sub}>
        You can upload any identity document from the options below. Some require front and back upload.
      </Text>

      <Text style={styles.label}>Select Identification Document type</Text>

      <TouchableOpacity 
        style={styles.dropdown}
        onPress={() => setShowModal(true)}
      >
        <Text style={styles.dropdownText}>
          {docType || 'Select Document Type'}
        </Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <TextInput placeholder="ID number" style={styles.input} />
        <TextInput placeholder="Expiry Date" style={styles.input} />
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.uploadBox}>
          <Text>ID Front</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.uploadBox}>
          <Text>ID Back</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => router.push('/proofOfAddress')}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.later}>Do this Later</Text>
      </TouchableOpacity>

      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.modalWrapper}>
          <View style={styles.modalBox}>

            <TouchableOpacity 
              onPress={() => {
                setDocType('International Passport');
                setShowModal(false);
              }}
            >
              <Text style={styles.modalItem}>International Passport</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => {
                setDocType('National ID');
                setShowModal(false);
              }}
            >
              <Text style={styles.modalItem}>National ID</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => {
                setDocType('Driver License');
                setShowModal(false);
              }}
            >
              <Text style={styles.modalItem}>Driver License</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40
  },
  back: {
    fontSize: 16
  },
  icon: {
    width: 150,
    height: 60,
    alignSelf: 'center',
    marginBottom: 10,
    resizeMode: 'contain'
  },
  Image: {
    width: 200,
    height: 150,
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 20,
    resizeMode: 'contain'
  },
  header: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10
  },
  sub: {
    textAlign: 'center',
    color: '#555',
    marginBottom: 20
  },
  label: {
    marginBottom: 5
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20
  },
  dropdownText: {
    fontSize: 14,
    color: '#333'
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12
  },
  uploadBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    height: 90
  },
  button: {
    backgroundColor: '#00AEEF',
    paddingVertical: 14,
    borderRadius: 8,
    marginBottom: 10
  },
  buttonText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: '600'
  },
  later: {
    textAlign: 'center',
    color: '#00AEEF',
    marginTop: 10
  },
  modalWrapper: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalBox: {
    width: '75%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8
  },
  modalItem: {
    fontSize: 15,
    paddingVertical: 10
  }
});