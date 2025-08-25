import { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'FitMind',
  slug: 'fitmind',
  scheme: 'fitmind',
  version: '0.1.0',
  orientation: 'portrait',
  platforms: ['ios', 'android'],
  userInterfaceStyle: 'automatic',
  updates: {
    fallbackToCacheTimeout: 0
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.example.fitmind',
    config: {
      usesNonExemptEncryption: false
    }
  },
  android: {
    package: 'com.example.fitmind'
  },
  extra: {
    eas: {
      projectId: process.env.EAS_PROJECT_ID || ''
    },
    FIREBASE_API_KEY: process.env.FIREBASE_API_KEY,
    AUTH_DOMAIN: process.env.AUTH_DOMAIN,
    PROJECT_ID: process.env.PROJECT_ID,
    STORAGE_BUCKET: process.env.STORAGE_BUCKET,
    MESSAGING_SENDER_ID: process.env.MESSAGING_SENDER_ID,
    APP_ID: process.env.APP_ID
  }
};

export default config;
