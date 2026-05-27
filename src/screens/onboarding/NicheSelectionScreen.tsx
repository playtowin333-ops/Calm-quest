import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useStore, Niche } from '../../store/useStore';
import { theme } from '../../utils/theme';
import { ScreenWrapper } from '../../components/ScreenWrapper';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';

const NicheSelectionScreen = ({ navigation }: any) => {
  const { niche, setNiche } = useStore();

  const niches: { id: Niche; title: string; description: string; icon: string }[] = [
    {
      id: 'Anxiety',
      title: 'Anxiety & Stress Relief',
      description: 'Find calm with breathing exercises and mini-games.',
      icon: '☁️',
    },
    {
      id: 'Christian',
      title: 'Christian Mindset',
      description: 'Faith-aligned daily devotionals and prayer challenges.',
      icon: '🌿',
    },
    {
      id: 'Entrepreneur',
      title: 'Entrepreneur Mindset',
      description: 'Focus, resilience, and high-performance productivity.',
      icon: '⛰️',
    },
  ];

  const handleContinue = () => {
    if (niche) {
      navigation.navigate('CompanionSelection');
    }
  };

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.title}>What is your focus today?</Text>
        <Text style={styles.subtitle}>Choose a path to begin your journey.</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {niches.map((item) => (
          <Card
            key={item.id}
            style={styles.card}
            onPress={() => setNiche(item.id)}
            isSelected={niche === item.id}
          >
            <Text style={styles.cardIcon}>{item.icon}</Text>
            <View style={styles.cardTextContainer}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
            </View>
          </Card>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton
          title="Begin My Journey"
          onPress={handleContinue}
          disabled={!niche}
        />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    ...theme.typography.h1,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.s,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  scrollContent: {
    paddingBottom: theme.spacing.m,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.m,
    padding: theme.spacing.l,
  },
  cardIcon: {
    fontSize: 40,
    marginRight: theme.spacing.m,
  },
  cardTextContainer: {
    flex: 1,
  },
  cardTitle: {
    ...theme.typography.h2,
    color: theme.colors.textPrimary,
    marginBottom: 4,
  },
  cardDescription: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
  footer: {
    marginTop: 'auto',
    paddingVertical: theme.spacing.m,
  },
});

export default NicheSelectionScreen;
