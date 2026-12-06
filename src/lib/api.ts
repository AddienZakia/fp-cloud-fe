import axios, { AxiosError } from 'axios';
import { GetServerSidePropsContext } from 'next/types';
import Cookies from 'universal-cookie';

import { getToken } from '@/lib/cookie';
import useAuthStore from '@/store/useAuthStore';
import { UninterceptedApiError } from '@/types/api';

const context = {} as GetServerSidePropsContext;

export const baseURL =
  process.env.NEXT_PUBLIC_RUN_MODE === 'development'
    ? process.env.NEXT_PUBLIC_API_URL_DEV || 'http://localhost:3000/api/v1'
    : process.env.NEXT_PUBLIC_API_URL_PROD ||
      process.env.NEXT_PUBLIC_API_URL_DEV ||
      'http://localhost:3000/api/v1';

export const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
});

api.defaults.withCredentials = false;
const isBrowser = typeof window !== 'undefined';

api.interceptors.request.use((config) => {
  if (config.headers) {
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }

    let token: string | undefined;

    if (!isBrowser) {
      const cookies = new Cookies(context.req?.headers.cookie);
      token = cookies.get('hiring-app') || cookies.get('token');
    } else {
      token = getToken() || useAuthStore.getState().token || undefined;
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization;
    }
  }

  return config;
});

api.interceptors.response.use(
  (config) => {
    return config;
  },
  (error: AxiosError<UninterceptedApiError>) => {
    if (error.response?.data?.message) {
      const rawMessage = error.response.data.message;
      const firstValidationMsg = error.response.data.error?.[0]?.message;
      const parsedMessage =
        typeof rawMessage === 'string'
          ? firstValidationMsg
            ? `${rawMessage}: ${firstValidationMsg}`
            : rawMessage
          : Object.values(rawMessage)[0]?.[0] || 'Terjadi kesalahan';

      return Promise.reject({
        ...error,
        response: {
          ...error.response,
          data: {
            ...error.response.data,
            message: parsedMessage,
          },
        },
      });
    }
    return Promise.reject(error);
  },
);

export default api;
