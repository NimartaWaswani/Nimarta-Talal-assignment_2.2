import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import FirebaseLoginScreen from '../FirebaseLoginScreen';
import FirebaseSignupScreen from '../FirebaseSignupScreen';
import FirebaseAddUserScreen from '../FirebaseAddUserScreen';
import FirebaseAllUsersScreen from '../FirebaseAllUsersScreen';
import { RootStackParamList } from '../navigation/types';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={FirebaseLoginScreen} />
      <Stack.Screen name="Signup" component={FirebaseSignupScreen} />
      <Stack.Screen name="AllUsers" component={FirebaseAllUsersScreen} />
      <Stack.Screen name="AddUser" component={FirebaseAddUserScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
