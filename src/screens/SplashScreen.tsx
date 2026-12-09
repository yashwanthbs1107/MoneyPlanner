
import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { validateSession } from '../services/api';

const SplashScreen = ({ navigation }: any) => {
  useEffect(() => {
    const checkLogin = async () => {
      try {
        const isLoggedIn = await validateSession();

        navigation.replace(isLoggedIn ? 'Main' : 'Login');
      } catch (error) {
        navigation.replace('Login');
      }
    };

    checkLogin();
  }, [navigation]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color="#16A36A" />
    </View>
  );
};

export default SplashScreen;
