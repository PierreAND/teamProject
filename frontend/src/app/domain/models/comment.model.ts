export interface Comment {
  id: number;
  content: string;
  userId: number;
  hikeId: number;
  createdAt: Date;
  updatedAt: Date;
  user?: {
    pseudo: string;
  };
}
