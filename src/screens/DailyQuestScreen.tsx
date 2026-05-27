import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { useStore } from '../store/useStore';
import { theme } from '../utils/theme';
import { BreatheCircle } from '../components/BreatheCircle';
import { BreathTracingGame } from '../components/BreathTracingGame';
import { BubblePopGame } from '../components/BubblePopGame';

type Step = 'intro' | 'breathe' | 'trace' | 'bubble' | 'journal' | 'finish';

const DailyQuestScreen = ({ navigation }: any) => {
  const [step, setStep] = useState<Step>('intro');
  const [journalEntry, setJournalEntry] = useState('');
  const { completeDailyQuest, addXP } = useStore();

  const handleNext = () => {
    if (step === 'intro') setStep('breathe');
    else if (step === 'breathe') setStep('trace');
    else if (step === 'trace') setStep('bubble');
    else if (step === 'bubble') setStep('journal');
    else if (step === 'journal') {
      completeDailyQuest();
      setStep('finish');
    }
    else navigation.goBack();
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Daily Quest</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.closeText}>Exit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {step === 'intro' && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Ready for your Daily Calm?</Text>
            <Text style={styles.stepDescription}>
              Take a few minutes to reset your mind and find your focus.
            </Text>
            <TouchableOpacity style={styles.button} onPress={handleNext}>
              <Text style={styles.buttonText}>Start Quest</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 'breathe' && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Mindful Breathing</Text>
            <BreatheCircle />
            <TouchableOpacity style={[styles.button, { marginTop: 40 }]} onPress={handleNext}>
              <Text style={styles.buttonText}>Done</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 'trace' && (
          <BreathTracingGame onFinish={handleNext} />
        )}

        {step === 'bubble' && (
          <BubblePopGame onFinish={handleNext} />
        )}

        {step === 'journal' && (
          <ScrollView contentContainerStyle={styles.stepContainer}>
            <Text style={styles.stepTitle}>Gratitude Journal</Text>
            <Text style={styles.stepDescription}>What are you grateful for today?</Text>
            <TextInput
              style={styles.input}
              multiline
              placeholder="Write your thoughts..."
              value={journalEntry}
              onChangeText={setJournalEntry}
            />
            <TouchableOpacity style={styles.button} onPress={handleNext}>
              <Text style={styles.buttonText}>Complete Quest</Text>
            </TouchableOpacity>
          </ScrollView>
        )}

        {step === 'finish' && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Quest Complete!</Text>
            <Text style={styles.xpText}>+200 XP</Text>
            <Text style={styles.gemText}>+10 Calm Gems</Text>
            <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
              <Text style={styles.buttonText}>Back to Home</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F4FF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2B2D42',
  },
  closeText: {
    color: '#6D6875',
    fontSize: 18,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  stepContainer: {
    alignItems: 'center',
    padding: 30,
  },
  stepTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2B2D42',
    marginBottom: 10,
    textAlign: 'center',
  },
  stepDescription: {
    fontSize: 16,
    color: '#6D6875',
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#A8DADC',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    elevation: 3,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    height: 150,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    textAlignVertical: 'top',
    marginBottom: 30,
    fontSize: 16,
  },
  xpText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#B5E48C',
    marginVertical: 10,
  },
  gemText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD1BA',
    marginBottom: 30,
  }
});

export default DailyQuestScreen;
