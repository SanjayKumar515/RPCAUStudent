import React, { FC } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Signin from '../screens/auth/signin/signin';
import { AuthStackProps } from '../@types';

const AuthStackNavigator: FC = () => {
  const AuthStack = createNativeStackNavigator<AuthStackProps>();

  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Signin" component={Signin} />
    </AuthStack.Navigator>
  );
};

export default AuthStackNavigator;
