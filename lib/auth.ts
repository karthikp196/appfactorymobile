import {
  GoogleAuthProvider,
  signInWithCredential,
  signOut as firebaseSignOut,
  type UserCredential,
} from 'firebase/auth';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';

import { auth } from '@/lib/firebase';
import { env } from '@/config/env';

WebBrowser.maybeCompleteAuthSession();

export function useGoogleAuthRequest() {
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId: env.GOOGLE_WEB_CLIENT_ID || undefined,
    iosClientId: env.GOOGLE_IOS_CLIENT_ID || undefined,
    androidClientId: env.GOOGLE_ANDROID_CLIENT_ID || undefined,
  });

  return { request, response, promptAsync };
}

export async function signInWithGoogle(idToken: string): Promise<UserCredential> {
  if (!auth) throw new Error('Firebase is not configured');
  const credential = GoogleAuthProvider.credential(idToken);
  return signInWithCredential(auth, credential);
}

export async function signOut(): Promise<void> {
  if (!auth) return;
  await firebaseSignOut(auth);
}
