import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle, TouchableOpacity } from 'react-native';
import { theme } from '../utils/theme';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  isSelected?: boolean;
}

export const Card = ({ children, style, onPress, isSelected }: CardProps) => {
  const Container = onPress ? TouchableOpacity : (View as any);
  
  return (
    <Container 
      style={[
        styles.card, 
        style, 
        isSelected && styles.selected
      ]} 
      onPress={onPress}
      activeOpacity={0.9}
    >
      {children}
    </Container>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.l,
    padding: theme.spacing.m,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selected: {
    borderColor: theme.colors.primary,
    backgroundColor: '#F0FBFC', // Light tint of aqua
  },
});
