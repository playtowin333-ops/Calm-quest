import React from 'react';
import { View, StyleSheet, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useStore } from '../store/useStore';
import { theme } from '../utils/theme';

const ProfileScreen = () => {
  const { level, xp, streak, gems, badges, resetProgress } = useStore();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarEmoji}>👤</Text>
        </View>
        <Text style={styles.userName}>Mindset Explorer</Text>
        <Text style={styles.userLevel}>Level {level} Seeker</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>XP</Text>
          <Text style={styles.statValue}>{Math.floor(xp)}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Streak</Text>
          <Text style={styles.statValue}>{streak}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Gems</Text>
          <Text style={styles.statValue}>{gems}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Badges & Achievements</Text>
        <View style={styles.badgesGrid}>
          {badges.length > 0 ? (
            badges.map((badge) => (
              <View key={badge.id} style={styles.badgeItem}>
                <View style={styles.badgeCircle}>
                  <Text style={styles.badgeEmoji}>🏆</Text>
                </View>
                <Text style={styles.badgeTitle}>{badge.title}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.noBadgesText}>Keep going to earn your first badge!</Text>
          )}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Notifications</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.settingItem, styles.dangerItem]} onPress={resetProgress}>
          <Text style={[styles.settingText, styles.dangerText]}>Reset All Progress</Text>
        </TouchableOpacity>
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
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    elevation: 3,
  },
  avatarEmoji: {
    fontSize: 50,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2B2D42',
  },
  userLevel: {
    fontSize: 16,
    color: '#6D6875',
    marginTop: 5,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  statBox: {
    backgroundColor: '#FFFFFF',
    width: '30%',
    padding: 15,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 2,
  },
  statLabel: {
    fontSize: 14,
    color: '#6D6875',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2B2D42',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2B2D42',
    marginBottom: 15,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  badgeItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 20,
  },
  badgeCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFD1BA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    elevation: 2,
  },
  badgeEmoji: {
    fontSize: 30,
  },
  badgeTitle: {
    fontSize: 12,
    color: '#2B2D42',
    textAlign: 'center',
  },
  noBadgesText: {
    color: '#6D6875',
    fontStyle: 'italic',
  },
  settingItem: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
  },
  settingText: {
    fontSize: 16,
    color: '#2B2D42',
  },
  dangerItem: {
    marginTop: 20,
  },
  dangerText: {
    color: '#FF8B94',
  }
});

export default ProfileScreen;
