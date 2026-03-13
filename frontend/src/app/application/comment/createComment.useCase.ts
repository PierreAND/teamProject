import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Comment } from "../../domain/models/comment.model";
import { COMMENT_REPOSITORY_TOKEN, ICommentRepository } from "../../domain/repositories/ICommentRepository.interface";

@Injectable()
export class CreateCommentUseCase {
   constructor(
    @Inject(COMMENT_REPOSITORY_TOKEN) private commentRepository: ICommentRepository
) { }

    execute(comment: Comment): Observable<Comment>{
     console.log('comment', comment)
        return this.commentRepository.create(comment)
    }
}
