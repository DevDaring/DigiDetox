import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Text, View, StyleSheet} from 'react-native';
import theme from '../config/theme';

// Import navigators
import GameNavigator from './GameNavigator';

// Import screens
import TimeAnalyticsScreen from '../screens/analytics/TimeAnalyticsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator();

const TabIcon = ({name, focused}) => {
  const getIcon = () => {
    switch (name) {
      case 'Game':
        return '🎮';
      case 'Analytics':
        return '📊';
      case 'Profile':
        return '👤';
      default:
        return '📱';
    }
  };

  return (
    <View style={styles.iconContainer}>
      <Text style={[styles.icon, focused && styles.iconFocused]}>
        {getIcon()}
      </Text>
    </View>
  );
};

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarIcon: ({focused}) => (
          <TabIcon name={route.name} focused={focused} />
        ),
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textLight,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: theme.typography.xs,
          fontWeight: '600',
        },
      })}>
      <Tab.Screen
        name="Game"
        component={GameNavigator}
        options={{tabBarLabel: 'Journey'}}
      />
      <Tab.Screen
        name="Analytics"
        component={TimeAnalyticsScreen}
        options={{tabBarLabel: 'Insights'}}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{tabBarLabel: 'Profile'}}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 24,
    opacity: 0.6,
  },
  iconFocused: {
    opacity: 1,
    transform: [{scale: 1.1}],
  },
});

export default TabNavigator;
