import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import React from 'react';

const StartHomeScreen = () => {
  return (
    <View style={styles.container}>
      {/* <StatusBar barStyle="light-content" backgroundColor="#cbdd42ff" /> */}

      <Text style={styles.appName}>japCounter</Text>
      <Text style={styles.tagline}>Focus • Discipline • Peace</Text>
      <ActivityIndicator size="large" color="#0202ffff" />
    </View>
  );
};

export default StartHomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050B1E', // dark base
    // this use for gradient background multiple color mixed
    experimental_backgroundImage:
      'linear-gradient(to bottom, #050B1E, #1E90FF, #050B1E, #15296aff)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    fontSize: 36,
    fontWeight: '700',
    color: '#1E90FF', // blue glow tone
    letterSpacing: 1,
  },
  tagline: {
    marginTop: 8,
    fontSize: 14,
    color: '#AFCBFF',
    letterSpacing: 1,
  },
});
