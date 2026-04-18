export interface Profile {
  id: string;
  name: string;
  age: number;
  bio: string;
  image: string;
  distance: string;
  interests: string[];
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  user: Partial<Profile>;
  lastMessage: string;
  timestamp: string;
}