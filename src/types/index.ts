export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  uid: string;
  email: string;
}

export interface Message {
  id: string;
  text: string;
  userId: string;
  userName: string;
  timestamp: any; // Firebase Timestamp
}
