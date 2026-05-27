import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withRepeat, 
  withSequence,
  Easing,
  withSpring
} from 'react-native-reanimated';
import { useStore, Companion } from '../store/useStore';

interface CompanionAvatarProps {
  type: Companion;
  animationState?: 'idle' | 'happy' | 'thinking' | 'levelUp';
}

export const CompanionAvatar = ({ type, animationState = 'idle' }: CompanionAvatarProps) => {
  const floatValue = useSharedValue(0);
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const glowOpacity = useSharedValue(0.3);

  useEffect(() => {
    // Basic idle animation
    floatValue.value = withRepeat(
      withSequence(
        withTiming(-5, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 2000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    glowOpacity.value = withRepeat(
      withSequence(
        withTiming(0.5, { duration: 1500 }),
        withTiming(0.3, { duration: 1500 })
      ),
      -1,
      true
    );
  }, []);

  useEffect(() => {
    if (animationState === 'happy') {
      scale.value = withSequence(
        withTiming(1.2, { duration: 200 }),
        withSpring(1)
      );
    } else if (animationState === 'thinking') {
      rotation.value = withSequence(
        withTiming(-15, { duration: 500 }),
        withTiming(0, { duration: 500 })
      );
    } else if (animationState === 'levelUp') {
      scale.value = withSequence(
        withTiming(1.5, { duration: 500 }),
        withSpring(1)
      );
    }
  }, [animationState]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: floatValue.value },
      { scale: scale.value },
      { rotate: `${rotation.value}deg` }
    ],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const renderCompanion = () => {
    switch (type) {
      case 'Luna':
        return (
          <View style={styles.lunaContainer}>
            <Animated.View style={[styles.glow, glowStyle, { backgroundColor: '#B5E48C' }]} />
            <Text style={{ fontSize: 80 }}>🦉</Text>
          </View>
        );
      case 'Pebble':
        return (
          <View style={styles.pebbleContainer}>
            <Animated.View style={[styles.glow, glowStyle, { backgroundColor: '#6D6875' }]} />
            <Text style={{ fontSize: 80 }}>🪨</Text>
          </View>
        );
      case 'Nimbus':
        return (
          <View style={styles.nimbusContainer}>
            <Animated.View style={[styles.glow, glowStyle, { backgroundColor: '#A8DADC' }]} />
            <Text style={{ fontSize: 80 }}>☁️</Text>
          </View>
        );
      default:
        return <Text style={{ fontSize: 80 }}>❓</Text>;
    }
  };

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      {renderCompanion()}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  lunaContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pebbleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  nimbusContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
