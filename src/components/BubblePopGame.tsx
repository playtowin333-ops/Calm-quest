import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, Dimensions, Pressable, Text } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withRepeat, 
  withSequence,
  Easing,
  runOnJS,
  interpolate
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { theme } from '../utils/theme';
import { useStore } from '../store/useStore';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface BubbleProps {
  id: number;
  size: number;
  color: string;
  onPop: (id: number) => void;
}

const Bubble = ({ id, size, color, onPop }: BubbleProps) => {
  const translateY = useSharedValue(SCREEN_HEIGHT + 100);
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);
  const startX = Math.random() * (SCREEN_WIDTH - size);
  const duration = 4000 + Math.random() * 3000;

  useEffect(() => {
    translateY.value = withTiming(-100, {
      duration,
      easing: Easing.linear,
    }, (finished) => {
      if (finished) {
        runOnJS(onPop)(id);
      }
    });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { translateX: startX },
      { scale: scale.value }
    ],
    opacity: opacity.value,
  }));

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    scale.value = withTiming(1.2, { duration: 100 });
    opacity.value = withTiming(0, { duration: 100 }, (finished) => {
      if (finished) {
        runOnJS(onPop)(id);
      }
    });
  };

  return (
    <Animated.View style={[styles.bubble, { width: size, height: size, borderRadius: size / 2, backgroundColor: color }, animatedStyle]}>
      <Pressable onPress={handlePress} style={styles.bubblePressable} />
    </Animated.View>
  );
};

export const BubblePopGame = ({ onFinish }: { onFinish: () => void }) => {
  const [bubbles, setBubbles] = useState<{ id: number; size: number; color: string }[]>([]);
  const [score, setScore] = useState(0);
  const completeMiniGame = useStore(state => state.completeMiniGame);
  const [timeLeft, setLeft] = useState(30);

  useEffect(() => {
    const bubbleInterval = setInterval(() => {
      const id = Date.now() + Math.random();
      const size = 30 + Math.random() * 40;
      const colors = ['#F8F4FF', '#A8DADC', '#FFD1BA'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      setBubbles(prev => [...prev, { id, size, color }]);
    }, 800);

    const timer = setInterval(() => {
      setLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          clearInterval(bubbleInterval);
          completeMiniGame();
          onFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(bubbleInterval);
      clearInterval(timer);
    };
  }, []);

  const handlePop = useCallback((id: number) => {
    setBubbles(prev => prev.filter(b => b.id !== id));
    setScore(s => s + 1);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.scoreText}>Pops: {score}</Text>
        <Text style={styles.timerText}>{timeLeft}s</Text>
      </View>
      {bubbles.map(bubble => (
        <Bubble 
          key={bubble.id} 
          id={bubble.id} 
          size={bubble.size} 
          color={bubble.color} 
          onPop={handlePop} 
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2B2D42', // Deep Charcoal as per MINI_GAMES.md
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 40,
    zIndex: 10,
  },
  scoreText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  timerText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  bubble: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  bubblePressable: {
    flex: 1,
  }
});
