import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../utils/theme';

interface MoodPickerProps {
  onMoodSelect: (mood: number) => void;
  selectedMood?: number | null;
}

export const MoodPicker = ({ onMoodSelect, selectedMood }: MoodPickerProps) => {
  const moods = [
    { value: 1, label: '😢' },
    { value: 2, label: '😟' },
    { value: 3, label: '😐' },
    { value: 4, label: '😊' },
    { value: 5, label: '🤩' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>How is your heart today?</Text>
      <View style={styles.moodRow}>
        {moods.map((mood) => (
          <TouchableOpacity
            key={mood.value}
            style={[
              styles.moodButton,
              selectedMood === mood.value && styles.selectedMoodButton,
            ]}
            onPress={() => onMoodSelect(mood.value)}
          >
            <Text style={styles.moodEmoji}>{mood.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: theme.spacing.m,
    alignItems: 'center',
  },
  title: {
    ...theme.typography.body,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.m,
    fontWeight: '600',
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: theme.spacing.s,
  },
  moodButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: theme.colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedMoodButton: {
    borderColor: theme.colors.primary,
    backgroundColor: '#F0FBFC',
    transform: [{ scale: 1.1 }],
  },
  moodEmoji: {
    fontSize: 24,
  },
});
