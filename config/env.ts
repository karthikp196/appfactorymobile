const optional = (name: string): string => {
  return process.env[name] ?? '';
};

export const env = {
  FIREBASE_API_KEY: optional('FIREBASE_API_KEY'),
  FIREBASE_AUTH_DOMAIN: optional('FIREBASE_AUTH_DOMAIN'),
  FIREBASE_PROJECT_ID: optional('FIREBASE_PROJECT_ID'),
  FIREBASE_STORAGE_BUCKET: optional('FIREBASE_STORAGE_BUCKET'),
  FIREBASE_MESSAGING_SENDER_ID: optional('FIREBASE_MESSAGING_SENDER_ID'),
  FIREBASE_APP_ID: optional('FIREBASE_APP_ID'),
  GOOGLE_WEB_CLIENT_ID: optional('GOOGLE_WEB_CLIENT_ID'),
  GOOGLE_IOS_CLIENT_ID: optional('GOOGLE_IOS_CLIENT_ID'),
  GOOGLE_ANDROID_CLIENT_ID: optional('GOOGLE_ANDROID_CLIENT_ID'),
} as const;

export const isFirebaseConfigured = Boolean(env.FIREBASE_API_KEY && env.FIREBASE_PROJECT_ID);
