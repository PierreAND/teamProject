import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateCommentUseCase } from '../../../application/comment/createComment.useCase';
import { GetAllCommentsUseCase } from '../../../application/comment/getAllComments.useCase';
import { Comment } from '../../../domain/models/comment.model';
import {AuthService} from '../../../infrastructure';
import {Router} from '@angular/router';

// interface Comment {
//   id: number;
//   userId: number;
//   userName: string;
//   content: string;
//   createdAt: Date;
// }

@Component({
  selector: 'app-comment-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './comment-list.component.html',
  styleUrls: ['./comment-list.component.scss'],
})
export class CommentListComponent implements OnInit {
  @Input() hikeId!: number;
  comments: Comment[] = [];
  newComment: string = '';
  newCommentForm!: FormGroup
  isExpanded: boolean = true;
  isInputFocused: boolean = false;

  constructor(
    private getAllCommentsUseCase: GetAllCommentsUseCase,
    private createCommentUseCase: CreateCommentUseCase,
    private authService: AuthService,
    private fb: FormBuilder,
    private router: Router
  ){
    this.newCommentForm = this.fb.group({
      content: new FormControl('', Validators.required),
      hike_id: new FormControl(this.hikeId, Validators.required),
      userId: new FormControl(1, Validators.required)
    })
  }

  ngOnInit() {
/*    this.getAllCommentsUseCase.execute(this.hikeId).subscribe(
      comment => {
        console.log(comment, 'comments');
        this.comments.push(comment);
      }
    );*/
    this.getComments();

  }

  toggleComments(): void {
    this.isExpanded = !this.isExpanded;
  }

  addComment(): void {
    if(!this.authService.isLogged()){
      this.router.navigate(['/login']);
    }
    this.newCommentForm.patchValue({
      hike_id: this.hikeId,
      userId: 1,
    });
    if(this.newCommentForm.valid) {
      this.createCommentUseCase.execute(this.newCommentForm.value).subscribe(
        comment => {
          this.comments.push(comment);
          this.newCommentForm.reset();
          console.log(this.hikeId, 'hikeIdDDDDDDDDDDDDD');
          this.getComments();
        }
      );
    } else {
      console.log('form not valid');
    }

  }

  getComments(){
    this.getAllCommentsUseCase.execute(this.hikeId).subscribe(
      comment => {
        console.log(comment, 'commentsALLLLLLLLLLLL');
        this.comments = comment.reverse();
      }
    )

  }
}
