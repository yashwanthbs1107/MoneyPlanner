
import * as Keychain from 'react-native-keychain';

const TOKEN_KEY = 'moneyplanner_auth';

export const saveToken = async (token: string): Promise<void> => {
  await Keychain.setGenericPassword('moneyplanner', token, {
    service: TOKEN_KEY,
  });

  const saved = await Keychain.getGenericPassword({
    service: TOKEN_KEY,
  });

  console.log('TOKEN SAVED:', !!saved);
};

export const getToken = async (): Promise<string | null> => {
  const credentials = await Keychain.getGenericPassword({
    service: TOKEN_KEY,
  });

  console.log('TOKEN FOUND:', !!credentials);

  return credentials ? credentials.password : null;
};

export const removeToken = async (): Promise<void> => {
  await Keychain.resetGenericPassword({
    service: TOKEN_KEY,
  });
};
