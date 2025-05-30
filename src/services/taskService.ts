import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { Task } from '../types';

const COLLECTION_NAME = 'tasks';

export const taskService = {
  // Criar nova tarefa
  async createTask(userId: string, title: string, description: string): Promise<string> {
    const taskData = {
      title,
      description,
      completed: false,
      userId,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };

    const docRef = await addDoc(collection(db, COLLECTION_NAME), taskData);
    return docRef.id;
  },
  // Listar tarefas do usuário
  async getUserTasks(userId: string): Promise<Task[]> {
    try {
      console.log('📋 Buscando tarefas para usuário:', userId);
      
      // Consulta simplificada sem orderBy para evitar problemas de índice
      const q = query(
        collection(db, COLLECTION_NAME),
        where('userId', '==', userId)
      );

      console.log('🔍 Executando consulta no Firestore...');
      const querySnapshot = await getDocs(q);
      
      console.log('📊 Documentos encontrados:', querySnapshot.size);
      
      const tasks = querySnapshot.docs.map(doc => {
        const data = doc.data();
        console.log('📄 Documento:', doc.id, data);
        
        return {
          id: doc.id,
          title: data.title,
          description: data.description,
          completed: data.completed,
          userId: data.userId,
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate()
        };
      }) as Task[];

      // Ordenar no cliente para evitar problemas de índice
      tasks.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      
      console.log('✅ Tarefas carregadas com sucesso:', tasks.length);
      return tasks;
    } catch (error) {
      console.error('❌ Erro ao carregar tarefas:', error);
      throw error;
    }
  },

  // Atualizar tarefa
  async updateTask(taskId: string, updates: Partial<Omit<Task, 'id' | 'userId' | 'createdAt'>>): Promise<void> {
    const taskRef = doc(db, COLLECTION_NAME, taskId);
    await updateDoc(taskRef, {
      ...updates,
      updatedAt: Timestamp.now()
    });
  },

  // Deletar tarefa
  async deleteTask(taskId: string): Promise<void> {
    const taskRef = doc(db, COLLECTION_NAME, taskId);
    await deleteDoc(taskRef);
  },

  // Toggle status da tarefa
  async toggleTaskCompletion(taskId: string, completed: boolean): Promise<void> {
    await this.updateTask(taskId, { completed });
  }
};
