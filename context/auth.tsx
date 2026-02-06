import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';

import { auth } from '@/lib/firebase';
import { isFirebaseConfigured } from '@/config/env';
import {
  useGoogleAuthRequest,
  signInWithGoogle,
  signOut as authSignOut,
} from '@/lib/auth';

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const noop = async () => {};

function UnconfiguredAuthProvider({ children }: PropsWithChildren) {
  return (
    <AuthContext.Provider value={{ user: null, isLoading: false, signIn: noop, signOut: noop }}>
      {children}
    </AuthContext.Provider>
  );
}

function ConfiguredAuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { response, promptAsync } = useGoogleAuthRequest();

  useEffect(() => {
    if (!auth) {
      setIsLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setIsLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (response?.type === 'success') {
      const { id_token } = response.params;
      if (id_token) {
        signInWithGoogle(id_token);
      }
    }
  }, [response]);

  const signIn = async () => {
    await promptAsync();
  };

  const signOut = async () => {
    await authSignOut();
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function AuthProvider({ children }: PropsWithChildren) {
  if (!isFirebaseConfigured) {
    return <UnconfiguredAuthProvider>{children}</UnconfiguredAuthProvider>;
  }
  return <ConfiguredAuthProvider>{children}</ConfiguredAuthProvider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
