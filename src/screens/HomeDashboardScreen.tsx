import React, { useState } from 'react';
import { View, StyleSheet, Text, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { useStore } from '../store/useStore';
import { theme } from '../utils/theme';
import { CompanionAvatar } from '../components/CompanionAvatar';
import { StreakFlame } from '../components/StreakFlame';
import { ProgressBar } from '../components/ProgressBar';

const { width } = Dimensions.get('window');

const HomeDashboardScreen = ({ navigation }: any) => {
  const { 
    niche, 
    companion, 
    companionName, 
    level, 
    xp, 
    streak, 
    gems,
    performMoodCheckIn,
    lastCheckIn
  } = useStore();

  const [companionMood, setCompanionMood] = useState<'idle' | 'happy' | 'thinking'>('idle');
  const today = new Date().toISOString().split('T')[0];
  const hasCheckedIn = lastCheckIn === today;

  const handleMoodSelect = (mood: number) => {
    performMoodCheckIn();
    setCompanionMood('happy');
    setTimeout(() => setCompanionMood('idle'), 3000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, Explorer</Text>
          <Text style={styles.levelText}>Level {level} Seeker</Text>
        </View>
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statEmoji}>💎</Text>
            <Text style={styles.statValue}>{gems}</Text>
          </View>
          <StreakFlame count={streak} />
        </View>
      </View>

      <View style={styles.companionSection}>
        <View style={styles.speechBubble}>
          <Text style={styles.speechText}>
            {hasCheckedIn 
              ? "You're doing great today! Ready for a quest?" 
              : `Hi! I'm ${companionName}. How are you feeling right now?`}
          </Text>
        </View>
        <CompanionAvatar type={companion} animationState={companionMood} />
        <Text style={styles.companionName}>{companionName}</Text>
      </View>

      {!hasCheckedIn && (
        <View style={styles.moodSection}>
          <Text style={styles.sectionTitle}>Heart Check-in</Text>
          <View style={styles.moodRow}>
            {['😢', '😟', '😐', '😊', '😁'].map((emoji, index) => (
              <TouchableOpacity 
                key={index} 
                style={styles.moodButton}
                onPress={() => handleMoodSelect(index)}
              >
                <Text style={styles.moodEmoji}>{emoji}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <View style={styles.questCard}>
        <View style={styles.questInfo}>
          <Text style={styles.questTitle}>Daily Quest</Text>
          <Text style={styles.questSub}>4 stages • 200 XP • 10 Gems</Text>
        </View>
        <ProgressBar progress={0.25} />
        <TouchableOpacity 
          style={styles.startButton}
          onPress={() => navigation.navigate('DailyQuest')}
        >
          <Text style={styles.startButtonText}>Continue Quest</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.gamesSection}>
        <Text style={styles.sectionTitle}>Mini-Games</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.gamesRow}>
          <TouchableOpacity style={styles.gameCard} onPress={() => navigation.navigate('DailyQuest')}>
            <Text style={styles.gameEmoji}>🫧</Text>
            <Text style={styles.gameName}>Bubble Pop</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.gameCard} onPress={() => navigation.navigate('DailyQuest')}>
            <Text style={styles.gameEmoji}>〰️</Text>
            <Text style={styles.gameName}>Tracing</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F4FF',
  },
  content: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2B2D42',
  },
  levelText: {
    fontSize: 16,
    color: '#6D6875',
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 10,
    elevation: 2,
  },
  statEmoji: {
    fontSize: 16,
    marginRight: 4,
  },
  statValue: {
    fontWeight: 'bold',
    color: '#2B2D42',
  },
  companionSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  speechBubble: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 25,
    marginBottom: 20,
    width: '80%',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  speechText: {
    fontSize: 16,
    color: '#2B2D42',
    textAlign: 'center',
    lineHeight: 22,
  },
  companionName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6D6875',
    marginTop: 10,
  },
  moodSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2B2D42',
    marginBottom: 15,
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  moodButton: {
    backgroundColor: '#FFFFFF',
    width: width * 0.15,
    height: width * 0.15,
    borderRadius: (width * 0.15) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  moodEmoji: {
    fontSize: 24,
  },
  questCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 24,
    marginBottom: 30,
    elevation: 3,
  },
  questInfo: {
    marginBottom: 15,
  },
  questTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2B2D42',
  },
  questSub: {
    fontSize: 14,
    color: '#6D6875',
    marginTop: 4,
  },
  startButton: {
    backgroundColor: '#A8DADC',
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 20,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  gamesSection: {
    marginBottom: 20,
  },
  gamesRow: {
    flexDirection: 'row',
  },
  gameCard: {
    backgroundColor: '#FFFFFF',
    width: 120,
    padding: 15,
    borderRadius: 20,
    marginRight: 15,
    alignItems: 'center',
    elevation: 2,
  },
  gameEmoji: {
    fontSize: 32,
    marginBottom: 10,
  },
  gameName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2B2D42',
  }
});

export default HomeDashboardScreen;
