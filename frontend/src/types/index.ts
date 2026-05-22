export interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  model?: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  model: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Model {
  name: string;
  size?: string;
  description?: string;
  modified_at?: string;
}

export interface AgentTemplate {
  id: string;
  name: string;
  description: string;
}

export interface FileUpload {
  file_id: string;
  filename: string;
  size: number;
  content_type: string;
  indexed: boolean;
}

export type Theme = "dark" | "light";
