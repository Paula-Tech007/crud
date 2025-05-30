import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  type User,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateEmail,
  reauthenticateWithCredential,
  EmailAuthProvider
} from 'firebase/auth';
import { auth } from '../lib/firebase';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUserEmail: (newEmail: string, password: string) => Promise<void>;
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

  const updateUserEmail = async (newEmail: string, password: string) => {
    if (!currentUser) {
      throw new Error('Usuário não autenticado');
    }

    try {
      // Reautenticar o usuário antes de atualizar o email
      const credential = EmailAuthProvider.credential(currentUser.email!, password);
      await reauthenticateWithCredential(currentUser, credential);
      
      // Atualizar o email
      await updateEmail(currentUser, newEmail);
    } catch (error: any) {
      console.error('Erro ao atualizar email:', error);
      
      if (error.code === 'auth/wrong-password') {
        throw new Error('Senha incorreta');
      } else if (error.code === 'auth/email-already-in-use') {
        throw new Error('Este email já está sendo usado por outra conta');
      } else if (error.code === 'auth/invalid-email') {
        throw new Error('Email inválido');
      } else if (error.code === 'auth/requires-recent-login') {
        throw new Error('Por segurança, faça login novamente antes de alterar o email');
      }
      
      throw error;
    }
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
    updateUserEmail,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
