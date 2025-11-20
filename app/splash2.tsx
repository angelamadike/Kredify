
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Splash2 = () => {
  const router = useRouter();

  // Auto-move to next screen after 4 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/splash3');
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      
      {/* BACK BUTTON */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.push('/splash1')}>
        <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity>

      {/* IMAGE SECTION */}
      <View style={styles.imageWrapper}>
        <Image
          source={require('../assets/images/splash2.png')}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      {/* BOTTOM SECTION */}
      <View style={styles.bottomSection}>
        
        <View style={styles.indicator}>
          <Text style={styles.dots}>••••</Text>
        </View>

        <Text style={styles.caption}>Finance that Hustle Today</Text>

        {/* FORWARD BUTTON */}
        <TouchableOpacity style={styles.button} onPress={() => router.push('/splash3')}>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
};

export default Splash2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  // BACK BUTTON STYLE
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 10,
    borderRadius: 10,
  },
  backArrow: {
    color: '#fff',
    fontSize: 22,
  },

  imageWrapper: {
    flex: 2,
    overflow: 'hidden',
    transform: [{ rotate: '-3deg' }],
  },
  image: {
    width: '115%',
    height: '115%',
    alignSelf: 'center',
  },

  bottomSection: {
    flex: 1,
    backgroundColor: '#00AEEF',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  indicator: {
    marginBottom: 10,
  },
  dots: {
    color: '#fff',
    fontSize: 20,
    letterSpacing: 3,
  },

  caption: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 20,
    paddingHorizontal: 20,
  },

  button: {
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 12,
    padding: 10,
  },
  arrow: {
    color: '#fff',
    fontSize: 22,
  },
});




