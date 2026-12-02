import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Course } from '../models/course';
import { Observable } from 'rxjs';
import { SERVER_URL } from '../config/configuration';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  constructor(private http: HttpClient) { }

  // Add Course
  addcourse(cou: FormData): Observable<any> {
    return this.http.post<any>(
      SERVER_URL + "/courses",
      cou
    );
  }

  // Get All Courses
  allcourses(): Observable<any> {
    return this.http.get<any>(
      SERVER_URL + "/courses"
    );
  }

  // Search Course
  searchcourse(nm: string): Observable<any> {
    return this.http.get<any>(
      SERVER_URL + "/courses/" + encodeURIComponent(nm)
    );
  }

  // Delete Course
  deletecourse(id: string): Observable<any> {
    return this.http.delete<any>(
      SERVER_URL + "/courses/" + id
    );
  }

  // Update Course
  updatecourse(nm: string, cou: FormData): Observable<any> {
    return this.http.put<any>(
      SERVER_URL + "/courses/" + encodeURIComponent(nm),
      cou
    );
  }
}