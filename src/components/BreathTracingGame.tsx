import React, { useState, useMemo, useRef } from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
import Svg, { Path, Circle, G } from 'react-native-svg';
import { GestureDetector, Gesture, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  useAnimatedProps,
  withSpring,
  withTiming,
  runOnJS,
  useDerivedValue
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { theme } from '../utils/theme';
import { useStore } from '../store/useStore';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const CANVAS_WIDTH = SCREEN_WIDTH * 0.9;
const CANVAS_HEIGHT = SCREEN_HEIGHT * 0.6;
const PADDING = 20;

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export const BreathTracingGame = ({ onFinish }: { onFinish: () => void }) => {
  const [level, setLevel] = useState(1);
  const fingerX = useSharedValue(0);
  const fingerY = useSharedValue(0);
  const isPressing = useSharedValue(false);
  const progress = useSharedValue(0);
  const completeMiniGame = useStore(state => state.completeMiniGame);

  const pathData = useMemo(() => {
    if (level === 1) {
      // Sine Wave
      let d = `M 0 ${CANVAS_HEIGHT / 2}`;
      for (let x = 0; x <= CANVAS_WIDTH; x += 10) {
        const y = CANVAS_HEIGHT / 2 + Math.sin((x / CANVAS_WIDTH) * Math.PI * 2) * (CANVAS_HEIGHT / 4);
        d += ` L ${x} ${y}`;
      }
      return d;
    } else if (level === 2) {
      // Infinity Loop (Figure 8)
      let d = '';
      for (let t = 0; t <= Math.PI * 2; t += 0.1) {
        const x = CANVAS_WIDTH / 2 + (Math.cos(t) * CANVAS_WIDTH * 0.4) / (1 + Math.sin(t) * Math.sin(t));
        const y = CANVAS_HEIGHT / 2 + (Math.sin(t) * Math.cos(t) * CANVAS_WIDTH * 0.4) / (1 + Math.sin(t) * Math.sin(t));
        if (t === 0) d += `M ${x} ${y}`;
        else d += ` L ${x} ${y}`;
      }
      return d + ' Z';
    } else {
      // Lissajous Curve
      let d = '';
      const A = CANVAS_WIDTH * 0.4;
      const B = CANVAS_HEIGHT * 0.4;
      const a = 3;
      const b = 2;
      const delta = Math.PI / 2;
      for (let t = 0; t <= Math.PI * 2; t += 0.05) {
        const x = CANVAS_WIDTH / 2 + A * Math.sin(a * t + delta);
        const y = CANVAS_HEIGHT / 2 + B * Math.sin(b * t);
        if (t === 0) d += `M ${x} ${y}`;
        else d += ` L ${x} ${y}`;
      }
      return d + ' Z';
    }
  }, [level]);

  // Point on path to follow
  const targetX = useSharedValue(0);
  const targetY = useSharedValue(0);

  // Approximate target movement based on path
  // For simplicity, we'll just use a circle for now and check proximity
  
  const gesture = Gesture.Pan()
    .onBegin((e) => {
      fingerX.value = e.x;
      fingerY.value = e.y;
      isPressing.value = true;
    })
    .onUpdate((e) => {
      fingerX.value = e.x;
      fingerY.value = e.y;
      
      // Proximity check logic would go here
      // For now, let's just track and increase progress if moving
      progress.value += 0.005;
      if (progress.value >= 1) {
        runOnJS(setLevel)(l => (l < 3 ? l + 1 : 1));
        progress.value = 0;
        if (level === 3) {
          runOnJS(completeMiniGame)();
          runOnJS(onFinish)();
        }
      }
    })
    .onEnd(() => {
      isPressing.value = false;
    });

  const animatedCircleStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: fingerX.value },
      { translateY: fingerY.value },
      { scale: withSpring(isPressing.value ? 1 : 0) }
    ],
    opacity: isPressing.value ? 0.6 : 0,
  }));

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: 1000 * (1 - progress.value)
  }));

  return (
    <GestureHandlerRootView style={styles.container}>
      <Text style={styles.title}>Trace the Path Level {level}</Text>
      <View style={styles.canvas}>
        <Svg width={CANVAS_WIDTH} height={CANVAS_HEIGHT}>
          <Path
            d={pathData}
            stroke="#A8DADC"
            strokeWidth={4}
            fill="none"
            opacity={0.3}
          />
          <AnimatedPath
            d={pathData}
            stroke="#FFD1BA"
            strokeWidth={6}
            fill="none"
            strokeDasharray={1000}
            animatedProps={animatedProps}
          />
        </Svg>
        <GestureDetector gesture={gesture}>
          <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: 'transparent' }]}>
             <Animated.View style={[styles.finger, animatedCircleStyle]} />
          </Animated.View>
        </GestureDetector>
      </View>
      <Text style={styles.instruction}>Keep your finger on the line</Text>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F4FF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2B2D42',
    marginBottom: 20,
  },
  canvas: {
    width: CANVAS_WIDTH,
    height: CANVAS_HEIGHT,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  finger: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFD1BA',
    position: 'absolute',
    top: -20,
    left: -20,
  },
  instruction: {
    marginTop: 20,
    color: '#6D6875',
    fontSize: 16,
  }
});
