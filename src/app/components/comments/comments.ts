import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Comment } from '../../models/comment';
import { CommentService } from '../../services/comment.service';

@Component({
  selector: 'app-comments',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './comments.html',
  styleUrl: './comments.css'
})
export class Comments implements OnInit {

  comments: Comment[] = [];

  bugId = 1;
  userId = 2;

  comment = '';

  constructor(
    private commentService: CommentService
  ) {}

  ngOnInit(): void {

    this.loadComments();

  }

  loadComments(): void {

    this.commentService.getComments(this.bugId)
      .subscribe({

        next: (data: Comment[]) => {

          this.comments = data;

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

addComment(): void {
  console.log("Comment value:", this.comment);

  if (!this.comment.trim()) {

    alert("Please enter a comment.");

    return;

  }

 const request = {

  userId: this.userId,
  comment: this.comment.trim()

};

console.log("Request:", request);

  this.commentService
    .addComment(this.bugId, request)
    .subscribe({

      next: (savedComment: Comment) => {

        alert("Comment Added Successfully");

        this.comments.push(savedComment);

        this.comment = '';

      },

      error: (err) => {

        console.error(err);

        alert(err.error);

      }

    });

}
}