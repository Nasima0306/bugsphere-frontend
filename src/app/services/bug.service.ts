import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Bug } from '../models/bug';

@Injectable({
  providedIn: 'root'
})
export class BugService {

  private apiUrl = 'http://localhost:8080/api/bugs';

  constructor(private http: HttpClient) {}

  // Get all bugs
  getBugs(): Observable<Bug[]> {

    return this.http.get<Bug[]>(this.apiUrl);

  }

  // Create Bug
  createBug(bug: any): Observable<Bug> {

    return this.http.post<Bug>(this.apiUrl, bug);

  }

  // Update Bug
  updateBug(id: number, bug: any): Observable<Bug> {

    return this.http.put<Bug>(
      `${this.apiUrl}/${id}`,
      bug
    );

  }

  // Delete Bug
  deleteBug(id: number): Observable<string> {

    return this.http.delete(
      `${this.apiUrl}/${id}`,
      {
        responseType: 'text'
      }
    );

  }

  // Assign Developer
  assignBug(
    bugId: number,
    developerId: number
  ): Observable<any> {

    return this.http.put(

      `${this.apiUrl}/${bugId}/assign`,

      {

        developerId: developerId

      }

    );

  }

  // Update Status
  updateBugStatus(
    bugId: number,
    status: string
  ): Observable<any> {

    return this.http.put(

      `${this.apiUrl}/${bugId}/status`,

      {

        status: status

      }

    );

  }

  // Upload Attachment
  uploadFile(
    bugId: number,
    file: File
  ): Observable<string> {

    const formData = new FormData();

    formData.append(
      'file',
      file
    );

    return this.http.post(

      `${this.apiUrl}/${bugId}/upload`,

      formData,

      {

        responseType: 'text'

      }

    );

  }

}