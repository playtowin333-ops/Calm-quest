import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { useStore } from '../store/useStore';
import { theme } from '../utils/theme';

// Screens
import NicheSelectionScreen from '../screens/onboarding/NicheSelectionScreen';
import CompanionSelectionScreen from '../screens/onboarding/CompanionSelectionScreen';
import QuickQuestScreen from '../screens/onboarding/QuickQuestScreen';
import HomeDashboardScreen from '../screens/HomeDashboardScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DailyQuestScreen from '../screens/DailyQuestScreen';
import PremiumSubscriptionScreen from '../screens/PremiumSubscriptionScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const OnboardingStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="NicheSelection" component={NicheSelectionScreen} />
    <Stack.Screen name="CompanionSelection" component={CompanionSelectionScreen} />
    <Stack.Screen name="QuickQuest" component={QuickQuestScreen} />
  </Stack.Navigator>
);

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeMain" component={HomeDashboardScreen} />
    <Stack.Screen name="DailyQuest" component={DailyQuestScreen} />
    <Stack.Screen name="Premium" component={PremiumSubscriptionScreen} />
  </Stack.Navigator>
);

const AppTabs = () => (
  <Tab.Navigator 
    screenOptions={{ 
      headerShown: false,
      tabBarActiveTintColor: theme.colors.primary,
      tabBarInactiveTintColor: theme.colors.textSecondary,
      tabBarStyle: {
        backgroundColor: theme.colors.white,
        borderTopWidth: 0,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        height: 60,
        paddingBottom: 8,
      }
    }}
  >
    <Tab.Screen 
      name="Home" 
      component={HomeStack} 
      options={{
        tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>🏠</Text>,
      }}
    />
    <Tab.Screen 
      name="Progress" 
      component={ProfileScreen} 
      options={{
        tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>📊</Text>,
      }}
    />
    <Tab.Screen 
      name="Settings" 
      component={ProfileScreen} 
      options={{
        tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>⚙️</Text>,
      }}
    />
  </Tab.Navigator>
);

import { Text } from 'react-native';

const AppNavigator = () => {
  const { isOnboarded } = useStore();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isOnboarded ? (
          <Stack.Screen name="Onboarding" component={OnboardingStack} />
        ) : (
          <Stack.Screen name="App" component={AppTabs} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
