import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { GoogleAuth } from 'react-native-nitro-google-auth';
import { googleLogin } from '../services/api';
import { saveToken } from '../services/auth';
type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

GoogleAuth.configure({
  webClientId: '371018050712-5nkof2gdo1435lluh289ku228iug6ema.apps.googleusercontent.com',
});



const LoginScreen = ({ navigation }: Props) => {
    const [loading, setLoading] = useState(false);




const handleGoogleSignIn = async () => {
  try {
    setLoading(true);

    const result = await GoogleAuth.signIn();

    if (!result.data) {
      if (result.error?.code !== 'CANCELLED') {
        Alert.alert(
          'Sign-in failed',
          result.error?.message ?? 'Please try again.'
        );
      }
      return;
    }

    const { idToken } = result.data;

    if (!idToken) {
      Alert.alert('Error', 'Google did not return an ID token.');
      return;
    }

    // Authenticate with FastAPI
    const data = await googleLogin(idToken);

    console.log('Backend authentication successful');
    console.log('MoneyPlanner user:', data.user);

    // Save JWT securely on the device
    await saveToken(data.access_token);

    console.log('JWT saved successfully');

    // Navigate only after saving the token
    navigation.replace('Main');

  } catch (error) {
    console.error('Login error:', error);

    Alert.alert(
      'Login Failed',
      'Unable to sign in. Please try again.'
    );
  } finally {
    setLoading(false);
  }
};



  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>

        <View style={styles.logo}>
          <Text style={styles.logoText}>M</Text>
        </View>

        <Text style={styles.title}>Welcome to</Text>
        <Text style={styles.appName}>MoneyPlanner</Text>

        <Text style={styles.subtitle}>
          Take control of your money.
          Track, manage and grow your finances.
        </Text>

      <Pressable
  style={styles.googleButton}
  onPress={handleGoogleSignIn}
  disabled={loading}
>
  <Text style={styles.googleText}>
    {loading ? 'Signing in...' : 'Continue with Google'}
  </Text>
</Pressable>

        <Text style={styles.privacy}>
          Your financial data stays private and secure.
        </Text>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07110D',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  logo: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: '#00C781',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 35,
  },
  logoText: {
    color: '#07110D',
    fontSize: 42,
    fontWeight: '800',
  },
  title: {
    color: '#91A99B',
    fontSize: 19,
  },
  appName: {
    color: '#F4FFF9',
    fontSize: 32,
    fontWeight: '800',
    marginTop: 5,
  },
  subtitle: {
    color: '#91A99B',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 23,
    marginTop: 15,
    marginBottom: 45,
  },
  googleButton: {
    width: '100%',
    height: 55,
    backgroundColor: '#F4FFF9',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleText: {
    color: '#07110D',
    fontSize: 16,
    fontWeight: '700',
  },
  privacy: {
    color: '#718579',
    fontSize: 11,
    marginTop: 30,
    textAlign: 'center',
  },
});

export default LoginScreen;
