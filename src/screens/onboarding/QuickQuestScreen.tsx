import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useStore } from '../../store/useStore';
import { theme } from '../../utils/theme';
import { ScreenWrapper } from '../../components/ScreenWrapper';
import { PrimaryButton } from '../../components/PrimaryButton';

const QuickQuestScreen = ({ navigation }: any) => {
  const { companion, companionName, completeOnboarding, addXP } = useStore();
  const [step, setStep] = useState(0);
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [step]);

  const steps = [
    {
      title: `Hello! I'm ${companionName}.`,
      subtitle: `I'm so glad you chose me to be your guide on this quest for calm.`,
      button: 'Next',
    },
    {
      title: 'Your First Quest',
      subtitle: 'Take a deep breath in... and a slow breath out. Feel the air fill your lungs.',
      button: 'I feel it',
    },
    {
      title: 'Quest Completed!',
      subtitle: 'You just earned your first 100 XP and the "First Breath" badge!',
      button: 'Enter Calm Quest',
    },
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      fadeAnim.setValue(0);
      setStep(step + 1);
    } else {
      addXP(100);
      completeOnboarding();
      // Navigation will be handled by the navigator observing isOnboarded
    }
  };

  return (
    <ScreenWrapper backgroundColor="#E8EAF6">
      <View style={styles.container}>
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          <Text style={styles.companionIcon}>
            {companion === 'Luna' ? '🦉' : companion === 'Pebble' ? '🪨' : '☁️'}
          </Text>
          <Text style={styles.title}>{steps[step].title}</Text>
          <Text style={styles.subtitle}>{steps[step].subtitle}</Text>
        </Animated.View>

        <View style={styles.footer}>
          <PrimaryButton
            title={steps[step].button}
            onPress={handleNext}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: theme.spacing.l,
  },
  companionIcon: {
    fontSize: 100,
    marginBottom: theme.spacing.xl,
  },
  title: {
    ...theme.typography.h1,
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginBottom: theme.spacing.m,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    position: 'absolute',
    bottom: theme.spacing.xl,
    width: '100%',
  },
});

export default QuickQuestScreen;
