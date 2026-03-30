import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const KREDIFY = () => {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/splash1');
    }, 5000); 

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>KREDIFY</Text>
    </View>
  );
};

export default KREDIFY;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#00AEEF', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    color: '#fff',
    fontSize: 48,
    fontWeight: 'bold',
  },
});
