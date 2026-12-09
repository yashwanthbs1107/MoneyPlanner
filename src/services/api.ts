
import axios from 'axios';
import { getToken, removeToken } from './auth';

export const API_BASE_URL = 'http://192.168.29.198:8000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

api.interceptors.request.use(async config => {
  const token = await getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const googleLogin = async (idToken: string) => {
  const response = await api.post('/auth/google', {
    id_token: idToken,
  });

  return response.data;
};


export const validateSession = async (): Promise<boolean> => {
  const token = await getToken();

  console.log('SESSION TOKEN EXISTS:', !!token);

  if (!token) {
    console.log('No saved token');
    return false;
  }

  try {
    const response = await api.get('/auth/me');

    console.log('SESSION VALIDATION STATUS:', response.status);
    console.log('SESSION USER:', response.data);

    return true;
  } catch (error: any) {
    console.log('SESSION VALIDATION FAILED');
    console.log('STATUS:', error.response?.status);
    console.log('ERROR:', error.message);
    console.log('SERVER RESPONSE:', error.response?.data);

    return false;
  }
};

export const getTransactions = (userId: number) => {
  return api.get(`/transactions/${userId}`);
};