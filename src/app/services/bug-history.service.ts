import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BugHistory } from '../models/bug-history';

@Injectable({
  providedIn: 'root'
})
export class BugHistoryService {

  private apiUrl = 'http://localhost:8080/api/history';

  constructor(private http: HttpClient) {}

  getHistory(bugId: number): Observable<BugHistory[]> {
    return this.http.get<BugHistory[]>(`${this.apiUrl}/${bugId}`);
  }
}