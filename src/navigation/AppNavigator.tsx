import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { AppStackParamList } from './types';

import TabNavigator from './TabNavigator';
import JapDetailScreen from '../screens/Japs/JapDetailScreen';
import CreateJapScreen from '../screens/Japs/CreateJapScreen';


const Stack = createStackNavigator<AppStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MainTabs"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="JapDetail"
        component={JapDetailScreen}
        options={{
          title: 'Jap Details',
          headerStyle: { backgroundColor: '#007AFF' },
          headerTintColor: '#fff',
        }}
      />
      <Stack.Screen
        name="CreateJap"
        component={CreateJapScreen}
        options={{
          title: 'Create Jap',
          headerStyle: { backgroundColor: '#007AFF' },
          headerTintColor: '#fff',
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;