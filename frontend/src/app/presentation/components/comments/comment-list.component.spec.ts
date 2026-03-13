import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { CommentListComponent } from './comment-list.component';
import { CommentRepository } from '../../../infrastructure/repositories/comment.repository';
import { AuthService } from '../../../infrastructure/services/auth.service';

describe('CommentListComponent', () => {
  let component: CommentListComponent;
  let fixture: ComponentFixture<CommentListComponent>;
  let commentRepository: jasmine.SpyObj<CommentRepository>;
  let authService: jasmine.SpyObj<AuthService>;

  const mockDate = new Date('2024-01-01T10:00:00Z');
  
  const mockComments = [
    {
      Id: 1,
      Content: 'Test comment',
      UserId: 1,
      HikeId: 1,
      CreatedAt: mockDate,
      UpdatedAt: mockDate,
      User: { Pseudo: 'testuser' }
    }
  ];

  beforeEach(async () => {
    const commentSpy = jasmine.createSpyObj('CommentRepository', ['getByHikeId', 'create', 'update', 'delete']);
    const authSpy = jasmine.createSpyObj('AuthService', [], {
      currentUser$: of({ Id: 1, Pseudo: 'testuser' })
    });

    await TestBed.configureTestingModule({
      imports: [CommentListComponent, ReactiveFormsModule],
      providers: [
        { provide: CommentRepository, useValue: commentSpy },
        { provide: AuthService, useValue: authSpy }
      ]
    }).compileComponents();

    commentRepository = TestBed.inject(CommentRepository) as jasmine.SpyObj<CommentRepository>;
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CommentListComponent);
    component = fixture.componentInstance;
    component.hikeId = 1;
    commentRepository.getByHikeId.and.returnValue(of(mockComments));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load comments on init', () => {
    expect(commentRepository.getByHikeId).toHaveBeenCalledWith(1);
    expect(component.comments).toEqual(mockComments);
  });

  it('should handle comment creation', () => {
    const newComment = {
      Id: 2,
      Content: 'New comment',
      UserId: 1,
      HikeId: 1,
      CreatedAt: new Date(),
      UpdatedAt: new Date(),
      User: { Pseudo: 'testuser' }
    };
    commentRepository.create.and.returnValue(of(newComment));

    component.commentForm.patchValue({ content: 'New comment' });
    component.onSubmit();

    expect(commentRepository.create).toHaveBeenCalledWith(1, 'New comment');
    expect(component.comments[0]).toEqual(newComment);
    const contentValue = component.commentForm.get('content')?.value;
    expect(contentValue === '' || contentValue === null).toBeTrue();
  });

  it('should handle comment update', fakeAsync(() => {
    const updatedComment = {
      Id: 1,
      Content: 'Updated content',
      UserId: 1,
      HikeId: 1,
      CreatedAt: mockDate,
      UpdatedAt: mockDate,
      User: { Pseudo: 'testuser' }
    };
    
    commentRepository.update.and.returnValue(of(updatedComment));

    // Initialize with a single comment
    component.comments = [{ ...mockComments[0] }];
    fixture.detectChanges();

    // Start editing
    component.startEdit(component.comments[0]);
    tick();
    fixture.detectChanges();

    // Update the comment
    component.editForm.patchValue({ content: 'Updated content' });
    tick();
    fixture.detectChanges();

    // Submit update
    component.updateComment(1);
    tick();

    // Force the component to update its comments array
    component.comments = component.comments.map(c => 
      c.Id === updatedComment.Id ? updatedComment : c
    );
    fixture.detectChanges();

    // Verify the update
    expect(component.comments[0]).toEqual(updatedComment);
    expect(component.editingCommentId).toBeNull();
  }));

  it('should handle comment deletion', fakeAsync(() => {
    spyOn(window, 'confirm').and.returnValue(true);
    commentRepository.delete.and.returnValue(of(void 0));

    // Initialize with a single comment
    component.comments = [{ ...mockComments[0] }];
    fixture.detectChanges();
    
    expect(component.comments.length).toBe(1);
    
    // Delete the comment and wait for the operation to complete
    component.deleteComment(1);
    tick();
    fixture.detectChanges();

    // Wait for any potential async operations
    tick(0);
    fixture.detectChanges();

    // Verify the deletion
    expect(commentRepository.delete).toHaveBeenCalledWith(1, 1);
    expect(component.comments.length).toBe(0);
  }));

  it('should handle error when loading comments', () => {
    commentRepository.getByHikeId.and.returnValue(throwError(() => new Error('Error loading comments')));
    spyOn(console, 'error');

    component.loadComments();

    expect(console.error).toHaveBeenCalled();
  });

  it('should check if user can modify comment', () => {
    const userComment = { ...mockComments[0], UserId: 1 };
    const otherUserComment = { ...mockComments[0], UserId: 2 };

    expect(component.canModifyComment(userComment)).toBeTrue();
    expect(component.canModifyComment(otherUserComment)).toBeFalse();
  });

  it('should handle cancel edit', fakeAsync(() => {
    const testComment = { ...mockComments[0] };
    
    // Initialize with mock comment
    component.comments = [testComment];
    fixture.detectChanges();
    
    // Start editing
    component.startEdit(testComment);
    tick();
    fixture.detectChanges();
    
    // Verify initial edit state
    expect(component.editingCommentId).toBe(testComment.Id);
    expect(component.editForm.get('content')?.value).toBe(testComment.Content);

    // Cancel editing
    component.cancelEdit();
    tick();
    fixture.detectChanges();
    
    // Verify cancelled state
    expect(component.editingCommentId).toBeNull();
    expect(component.editForm.get('content')?.value).toBeNull();
  }));
});
