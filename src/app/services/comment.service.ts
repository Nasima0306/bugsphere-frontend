import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Comment } from '../models/comment';

@Injectable({
  providedIn: 'root'
})
export class CommentService {

  private apiUrl = 'http://localhost:8080/api/comments';

  constructor(private http: HttpClient) {}

  getComments(bugId: number): Observable<Comment[]> {

    return this.http.get<Comment[]>(
      `${this.apiUrl}/${bugId}`
    );

  }

  addComment(bugId: number, request: any): Observable<Comment> {

    return this.http.post<Comment>(
      `${this.apiUrl}/${bugId}`,
      request
    );

  }

}