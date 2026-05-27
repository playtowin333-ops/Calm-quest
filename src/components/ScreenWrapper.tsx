import React from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar, StyleProp, ViewStyle } from 'react-native';
import { theme } from '../utils/theme';

interface ScreenWrapperProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  backgroundColor?: string;
}

export const ScreenWrapper = ({ children, style, backgroundColor }: ScreenWrapperProps) => {
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: backgroundColor || theme.colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={backgroundColor || theme.colors.background} />
      <View style={[styles.container, style]}>
        {children}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: theme.spacing.l,
    paddingVertical: theme.spacing.m,
  },
});
