// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import apiClient from './client';

export const loginServer = async ({ password }) => {
  const response = await apiClient.post('/v1/auth/login', { password });
  return response.data;
};

export const logoutServer = async () => {
  const response = await apiClient.post('/v1/auth/logout');
  return response.data;
};
