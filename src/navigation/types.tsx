import { NavigatorScreenParams } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// Auth Stack Params
// 🔹 undefined ka matlab → is screen ko koi params nahi chahiye
export type AuthStackParamList = {
  StartHome: undefined;
  Login: undefined;
  Signup: undefined;
  ForgotPassword: undefined;
};

// Tab Navigator Param List
// 🔹 undefined ka matlab → is screen ko koi params nahi chahiye her no need
export type TabParamList = {
  Home: undefined;
  Japs: undefined;
  Profile: undefined;
};

// App Stack Params (includes tabs + other screens)
export type AppStackParamList = {
  MainTabs: NavigatorScreenParams<TabParamList>;
  JapDetail: { japId: string };
  CreateJap: undefined;
  EditJap: { japId: string };
};

// Root Navigator Params
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  App: NavigatorScreenParams<AppStackParamList>;
};

export type AuthNavigationProp = StackNavigationProp<AuthStackParamList>;
export type AppNavigationProp = StackNavigationProp<AppStackParamList>;
