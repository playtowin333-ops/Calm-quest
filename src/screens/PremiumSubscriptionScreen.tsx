import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { theme } from '../utils/theme';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { PrimaryButton } from '../components/PrimaryButton';
import { Card } from '../components/Card';

const PremiumSubscriptionScreen = ({ navigation }: any) => {
  const benefits = [
    { id: 1, text: 'Streak Repair (never lose your progress)', icon: '🔧' },
    { id: 2, text: 'AI Advanced Coaching & Insights', icon: '🧠' },
    { id: 3, text: 'Exclusive Calming Mini-Games', icon: '🎮' },
    { id: 4, text: 'Premium Meditation Soundscapes', icon: '🎵' },
  ];

  const plans = [
    { id: 'monthly', title: 'Monthly', price: '$9.99', period: '/ mo', popular: false },
    { id: 'yearly', title: 'Yearly', price: '$59.99', period: '/ yr', popular: true, savings: 'Save 50%' },
  ];

  return (
    <ScreenWrapper backgroundColor="#1A1B2E">
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity 
          style={styles.closeButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.heroTitle}>Unlock Your Full Potential for Calm</Text>
          <Text style={styles.heroSubtitle}>Join Premium for the ultimate mindset experience.</Text>
        </View>

        <View style={styles.benefitsContainer}>
          {benefits.map((benefit) => (
            <View key={benefit.id} style={styles.benefitItem}>
              <Text style={styles.benefitIcon}>{benefit.icon}</Text>
              <Text style={styles.benefitText}>{benefit.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.plansContainer}>
          {plans.map((plan) => (
            <Card 
              key={plan.id} 
              style={[styles.planCard, plan.popular && styles.popularCard]}
              onPress={() => {}}
            >
              {plan.popular && (
                <View style={styles.popularBadge}>
                  <Text style={styles.popularText}>BEST VALUE</Text>
                </View>
              )}
              <Text style={styles.planTitle}>{plan.title}</Text>
              <View style={styles.priceContainer}>
                <Text style={styles.planPrice}>{plan.price}</Text>
                <Text style={styles.planPeriod}>{plan.period}</Text>
              </View>
              {plan.savings && <Text style={styles.savingsText}>{plan.savings}</Text>}
            </Card>
          ))}
        </View>

        <PrimaryButton 
          title="Start 7-Day Free Trial" 
          onPress={() => {}} 
          style={styles.subscribeButton} 
        />
        
        <Text style={styles.footerNote}>
          Cancel anytime. Recurring billing. Terms apply.
        </Text>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  closeButton: {
    alignSelf: 'flex-end',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.m,
  },
  closeIcon: {
    color: 'white',
    fontSize: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  heroTitle: {
    ...theme.typography.h1,
    color: 'white',
    textAlign: 'center',
    marginBottom: theme.spacing.m,
  },
  heroSubtitle: {
    ...theme.typography.body,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    paddingHorizontal: theme.spacing.l,
  },
  benefitsContainer: {
    marginBottom: theme.spacing.xxl,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.m,
    paddingHorizontal: theme.spacing.m,
  },
  benefitIcon: {
    fontSize: 24,
    marginRight: theme.spacing.m,
  },
  benefitText: {
    ...theme.typography.body,
    color: 'white',
    flex: 1,
  },
  plansContainer: {
    flexDirection: 'row',
    gap: theme.spacing.m,
    marginBottom: theme.spacing.xl,
  },
  planCard: {
    flex: 1,
    padding: theme.spacing.l,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderColor: 'rgba(255,255,255,0.1)',
  },
  popularCard: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
    backgroundColor: 'rgba(168, 218, 220, 0.1)',
  },
  popularBadge: {
    position: 'absolute',
    top: -12,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  popularText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
  },
  planTitle: {
    ...theme.typography.body,
    color: 'white',
    fontWeight: '600',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  planPrice: {
    ...theme.typography.h1,
    color: 'white',
  },
  planPeriod: {
    ...theme.typography.caption,
    color: 'rgba(255,255,255,0.5)',
    marginLeft: 2,
  },
  savingsText: {
    fontSize: 12,
    color: theme.colors.success,
    fontWeight: 'bold',
    marginTop: 4,
  },
  subscribeButton: {
    backgroundColor: theme.colors.primary,
    marginBottom: theme.spacing.m,
  },
  footerNote: {
    ...theme.typography.caption,
    color: 'rgba(255,255,255,0.4)',
    textAlign: 'center',
    marginBottom: theme.spacing.xxl,
  },
});

export default PremiumSubscriptionScreen;
