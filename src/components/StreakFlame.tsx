import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../utils/theme';

interface StreakFlameProps {
  count: number;
}

export const StreakFlame = ({ count }: StreakFlameProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔥</Text>
      <Text style={styles.count}>{count}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0', // Very light orange
    paddingHorizontal: theme.spacing.s,
    paddingVertical: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FFE0B2',
  },
  icon: {
    fontSize: 16,
    marginRight: 4,
  },
  count: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#F57C00', // Deep orange
  },
});
