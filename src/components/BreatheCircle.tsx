import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withRepeat, 
  withSequence,
  Easing,
  interpolate,
  useDerivedValue
} from 'react-native-reanimated';
import { theme } from '../utils/theme';

const { width } = Dimensions.get('window');
const CIRCLE_SIZE = width * 0.7;

export const BreatheCircle = () => {
  const scale = useSharedValue(0.4);
  const [text, setText] = useState('Breathe In');
  const shimmer = useSharedValue(1);

  useEffect(() => {
    const runCycle = () => {
      // Inhale
      setText('Breathe In');
      scale.value = withTiming(1, { 
        duration: 4000, 
        easing: Easing.out(Easing.quad) 
      }, () => {
        // Hold
        runOnJS(setText)('Hold');
        shimmer.value = withRepeat(
          withSequence(
            withTiming(1.05, { duration: 1000 }),
            withTiming(1, { duration: 1000 })
          ),
          2,
          true
        );
        
        scale.value = withTiming(1, { duration: 4000 }, () => {
          // Exhale
          runOnJS(setText)('Breathe Out');
          scale.value = withTiming(0.4, { 
            duration: 6000, 
            easing: Easing.inOut(Easing.quad) 
          }, () => {
            runOnJS(runCycle)();
          });
        });
      });
    };

    runCycle();
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value * shimmer.value }],
    opacity: interpolate(scale.value, [0.4, 1], [0.6, 1]),
  }));

  // Re-define runOnJS for inner scope if needed, but better to import it
  // Wait, I forgot to import runOnJS
  return (
    <View style={styles.container}>
      <Animated.View style={[styles.outerCircle, animatedStyle]}>
        <View style={styles.innerCircle}>
          <Text style={styles.text}>{text}</Text>
        </View>
      </Animated.View>
    </View>
  );
};

import { runOnJS } from 'react-native-reanimated';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerCircle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: '#A8DADC',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#A8DADC',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  innerCircle: {
    width: CIRCLE_SIZE * 0.8,
    height: CIRCLE_SIZE * 0.8,
    borderRadius: (CIRCLE_SIZE * 0.8) / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
