export class CommentEntity {
  id!: number;
  content!: string;
  hike_id!: number;
  user_id!: number;

  constructor(comment: Partial<CommentEntity>){
    Object.assign(this, comment)
  }
}
