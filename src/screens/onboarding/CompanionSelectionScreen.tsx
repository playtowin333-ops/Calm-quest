import React from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, TextInput } from 'react-native';
import { useStore, Companion } from '../../store/useStore';
import { theme } from '../../utils/theme';
import { ScreenWrapper } from '../../components/ScreenWrapper';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.7;

const CompanionSelectionScreen = ({ navigation }: any) => {
  const { companion, setCompanion, companionName, setCompanionName } = useStore();

  const companions: { id: Companion; name: string; description: string; icon: string }[] = [
    {
      id: 'Luna',
      name: 'Luna',
      description: 'A soft, glowing owl of Wisdom and Calm.',
      icon: '🦉',
    },
    {
      id: 'Pebble',
      name: 'Pebble',
      description: 'A round, friendly rock of Stability and Strength.',
      icon: '🪨',
    },
    {
      id: 'Nimbus',
      name: 'Nimbus',
      description: 'A small, shape-shifting cloud of Flexibility and Flow.',
      icon: '☁️',
    },
  ];

  const handleContinue = () => {
    if (companion && companionName.trim()) {
      navigation.navigate('QuickQuest');
    }
  };

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.title}>Choose Your Quest Companion</Text>
        <Text style={styles.subtitle}>Your AI mentor that evolves with you.</Text>
      </View>

      <View style={styles.listContainer}>
        <FlatList
          data={companions}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id!}
          snapToInterval={CARD_WIDTH + theme.spacing.m}
          decelerationRate="fast"
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <Card
              style={[styles.companionCard, { width: CARD_WIDTH }]}
              onPress={() => {
                setCompanion(item.id);
                if (!companionName) setCompanionName(item.name);
              }}
              isSelected={companion === item.id}
            >
              <Text style={styles.companionIcon}>{item.icon}</Text>
              <Text style={styles.companionName}>{item.name}</Text>
              <Text style={styles.companionDescription}>{item.description}</Text>
            </Card>
          )}
        />
      </View>

      {companion && (
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Give your companion a name:</Text>
          <TextInput
            style={styles.input}
            value={companionName}
            onChangeText={setCompanionName}
            placeholder="Enter name..."
            placeholderTextColor={theme.colors.textSecondary}
          />
        </View>
      )}

      <View style={styles.footer}>
        <PrimaryButton
          title={companion ? `Select ${companionName || companion}` : 'Choose a Companion'}
          onPress={handleContinue}
          disabled={!companion || !companionName.trim()}
        />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: theme.spacing.l,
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
  listContainer: {
    marginHorizontal: -theme.spacing.l,
    height: 320,
  },
  listContent: {
    paddingHorizontal: theme.spacing.l,
    paddingVertical: theme.spacing.m,
  },
  companionCard: {
    marginRight: theme.spacing.m,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
  },
  companionIcon: {
    fontSize: 80,
    marginBottom: theme.spacing.m,
  },
  companionName: {
    ...theme.typography.h2,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.s,
  },
  companionDescription: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  inputContainer: {
    marginTop: theme.spacing.l,
  },
  inputLabel: {
    ...theme.typography.body,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.s,
  },
  input: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.m,
    padding: theme.spacing.m,
    fontSize: 16,
    color: theme.colors.textPrimary,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  footer: {
    marginTop: 'auto',
    paddingVertical: theme.spacing.m,
  },
});

export default CompanionSelectionScreen;
