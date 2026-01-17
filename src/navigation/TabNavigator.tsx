// React import – functional component banane ke liye
import React from 'react';

// Bottom Tab Navigation create karne ke liye
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Icons ke liye MaterialCommunityIcons
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// TypeScript type for tab navigation (screen names + params)
import { TabParamList } from './types';
import JapsListScreen from '../screens/Japs/JapsListScreen';
import HomeScreem from '../screens/Home/HomeScreem';
import ProfileScreen from '../screens/Profile/ProfileScreen';

// Bottom Tab Navigator create kiya
// TabParamList se type safety milti hai
const Tab = createBottomTabNavigator<TabParamList>();

// TabNavigator component – main app navigation ke liye
const TabNavigator: React.FC = () => {
  return (
    // Tab.Navigator saare tabs ko manage karta hai
    <Tab.Navigator
      // screenOptions → sabhi tabs/screens ke common styles
      screenOptions={{
        // Active tab ka color
        tabBarActiveTintColor: '#007AFF',

        // Inactive tab ka color
        tabBarInactiveTintColor: '#8E8E93',

        // Bottom tab bar ka design
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#E5E5EA',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },

        // Tab ke label ka style
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },

        // Header (top bar) ka background
        headerStyle: {
          backgroundColor: '#007AFF',
        },

        // Header text/icon ka color
        headerTintColor: '#fff',

        // Header title ka style
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      {/* HOME TAB */}
      <Tab.Screen
        name="Home" // Tab ka unique name
        component={HomeScreem} // Screen component
        options={{
          tabBarLabel: 'Home', // Bottom me label
          tabBarIcon: ({ color, size }) => (
            // Home icon
            <Icon name="home" color={color} size={size} />
          ),
        }}
      />

      {/* JAPS TAB */}
      <Tab.Screen
        name="Japs"
        component={JapsListScreen}
        options={{
          tabBarLabel: 'Japs',
          tabBarIcon: ({ color, size }) => (
            // Counter / Japs icon
            <Icon name="counter" color={color} size={size} />
          ),
        }}
      />

      {/* PROFILE TAB */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            // User profile icon
            <Icon name="account" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Export so RootNavigator / AppNavigator use kar sake
export default TabNavigator;
