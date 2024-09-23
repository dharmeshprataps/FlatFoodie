import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    // Simulate a splash screen delay (adjust as needed)
    setTimeout(() => {
      navigation.replace('Login'); // Navigate to Login screen after delay
    }, 2000);
  }, []);

  return (
    <View style={styles.container}>
      <Image 
        source={require('./assets/app-logo.png')} // Replace with your app logo
        style={styles.logo} 
      />
      <Text style={styles.tagline}>Meal planning made easy for flatmates!</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  tagline: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default SplashScreen;