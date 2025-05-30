import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  type User,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../lib/firebase';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => {
  return useContext(AuthContext);
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);  const register = async (email: string, password: string) => {
    try {
      console.log('🔥 Tentando registrar usuário:', email);
      const result = await createUserWithEmailAndPassword(auth, email, password);
      console.log('✅ Usuário registrado com sucesso:', result.user.uid);
    } catch (error: any) {
      // Logs específicos para ajudar no debug
      console.error('❌ Erro no registro:', error);
      console.error('🔍 Código do erro:', error.code);
      console.error('📝 Mensagem do erro:', error.message);
      
      // Re-throw o erro original para o componente tratar
      throw error;
    }
  };
  const login = async (email: string, password: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      console.error('Erro no login:', error);
      
      if (error.code === 'auth/configuration-not-found' || 
          error.code === 'auth/invalid-api-key') {
        throw new Error('Configuração do Firebase inválida. Verifique as credenciais em firebase.ts');
      }
      
      throw error; // Re-throw o erro original para o componente tratar
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value: AuthContextType = {
    currentUser,
    login,
    register,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
