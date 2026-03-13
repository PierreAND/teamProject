@Component({
  selector: 'app-comment-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="comments-section">
      <div class="comments-header">
        <div class="header-content">
          <h3>Commentaires</h3>
          <span class="comment-count">({{comments.length}})</span>
        </div>
        <button class="toggle-button" (click)="toggleComments()">
          <i class="toggle-icon">{{ isExpanded ? '▼' : '▶' }}</i>
        </button>
      </div>
      
      <div class="comments-content" *ngIf="isExpanded">
        <div class="comment-form">
          <div class="input-wrapper">
            <input
              type="text"
              [(ngModel)]="newComment"
              placeholder="Ajouter un commentaire..."
              class="comment-input"
              [class.active]="isInputFocused"
              (focus)="isInputFocused = true"
              (blur)="isInputFocused = false"
              (keyup.enter)="addComment()"
            >
            <button 
              class="emoji-button"
              (click)="toggleEmojiPicker()"
              title="Ajouter un emoji">
              😊
            </button>
          </div>
          <button 
            class="submit-button"
            [disabled]="!newComment.trim()"
            (click)="addComment()">
            Commenter
          </button>
        </div>

        <div class="comments-list">
          <div class="comment-item" *ngFor="let comment of comments">
            <div class="comment-header">
              <div class="user-info">
                <img 
                  [src]="comment.User?.Avatar || 'assets/images/default-avatar.png'" 
                  [alt]="comment.User?.Pseudo"
                  class="avatar"
                >
                <span class="username">{{comment.User?.Pseudo}}</span>
              </div>
              <span class="timestamp">{{comment.CreatedAt | date:'dd/MM/yyyy'}}</span>
            </div>
            
            <p class="comment-content">{{comment.Content}}</p>
            
            <div class="comment-actions">
              <button 
                class="like-button" 
                [class.active]="comment.isLiked"
                (click)="toggleLike(comment)">
                ❤️
              </button>
              <button 
                class="reply-button"
                (click)="replyToComment(comment)">
                💬
              </button>
            </div>
          </div>
        </div>

        <button 
          *ngIf="hasMoreComments"
          class="load-more"
          (click)="loadMoreComments()">
          Voir plus de commentaires
        </button>
      </div>
    </div>
  `
})
export class CommentListComponent implements OnInit {
  @Input() hikeId!: number;
  comments: Comment[] = [];
  newComment = '';
  isExpanded = true;
  isInputFocused = false;
  hasMoreComments = false;

  constructor(private commentService: CommentService) {}

  ngOnInit() {
    this.loadComments();
  }

  toggleComments() {
    this.isExpanded = !this.isExpanded;
  }

  toggleEmojiPicker() {
    // Implémentation du picker d'emoji
  }

  addComment() {
    if (this.newComment.trim()) {
      // Logique d'ajout de commentaire
      this.newComment = '';
    }
  }

  toggleLike(comment: Comment) {
    // Logique de like/unlike
  }

  replyToComment(comment: Comment) {
    // Logique de réponse
  }

  loadMoreComments() {
    // Logique de chargement de plus de commentaires
  }

  private loadComments() {
    // Chargement initial des commentaires
  }
} 