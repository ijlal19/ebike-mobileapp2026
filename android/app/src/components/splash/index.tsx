import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";

const Splash_Screen = () => {
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.splashContainer}>
      <Animated.Image
        source={require('../../../../../images/splash.png')}
        style={[styles.splashLogo, { transform: [{ scale: scaleAnim }] }]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: '#6fac48',
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashLogo: {
    width: '100%',
    height: '90%'
  },
});

export default Splash_Screen;