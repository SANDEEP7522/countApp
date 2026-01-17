import React, { useEffect, useState } from 'react';

// createStackNavigator is used to create a stack-based navigation (screen on top of screen)
import { createStackNavigator } from '@react-navigation/stack';

// TypeScript type for all auth-related screens and their params
// This helps with type safety and auto-suggestions
import { AuthStackParamList } from './types';
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/Auth/ForgotPasswordScreen';
import StartHomeScreen from '../screens/Home/StartHomeScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Create a Stack Navigator instance
// AuthStackParamList ensures only defined screens can be used
const Stack = createStackNavigator<AuthStackParamList>();

// AuthNavigator is a separate navigator for authentication flow
// It will be used when the user is NOT logged in
const AuthNavigator: React.FC = () => {
const [initialRoute, setInitialRoute] = useState<keyof AuthStackParamList | undefined>(undefined);
  useEffect(() => {
    checkFirstLayout();
  });

  const checkFirstLayout = async () => {
    try {
      const hasLaunched = await AsyncStorage.getItem('hasLaunchedBefore');
      if (hasLaunched === null) {
        await AsyncStorage.setItem('hasLaunchedBefore', 'true');
        setInitialRoute('StartHome');
      } else {
        setInitialRoute('Login');
      }
    } catch (error) {
      console.log('Error checking first layout:', error);
      setInitialRoute('Login'); // default login error
    }
  };

  if (initialRoute === null) {
    return null;
  }

  return (
    // Stack.Navigator manages screen transitions like push/pop
    <Stack.Navigator initialRouteName={initialRoute}
      // screenOptions apply to ALL screens inside this navigator
      screenOptions={{
        // We hide header because auth screens usually have custom UI
        headerShown: false,

        // Background color for all screens
        cardStyle: { backgroundColor: '#fff' },
      }}

     
    >
      {/* <Stack.Screen
        name="StartHome" // Screen name used for navigation
        component={StartHomeScreen} // Component to render
      /> */}
      {/* Login screen – first screen user sees */}
      <Stack.Screen
        name="Login" // Screen name used for navigation
        component={LoginScreen} // Component to render
      />

      {/* Signup screen – navigate here from Login */}
      <Stack.Screen name="Signup" component={RegisterScreen} />

      {/* Forgot password screen – reset password flow */}
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
};

// Export so it can be used inside RootNavigator / App.tsx
export default AuthNavigator;
