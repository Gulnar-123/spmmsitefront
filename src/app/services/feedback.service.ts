import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { SERVER_URL } from '../config/configuration';
import { Feedback } from '../models/feedback';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {

  constructor(private http: HttpClient) { }

  // Add Feedback
  addfeedback(feedback: Feedback): Observable<any> {

    return this.http.post<any>(
      SERVER_URL + '/feedbacks',
      feedback
    );

  }

  // Get All Feedbacks
  allfeedbacks(): Observable<any> {

    return this.http.get<any>(
      SERVER_URL + '/feedbacks'
    );

  }

  // Delete Feedback
  deletefeedback(id: string): Observable<any> {

    return this.http.delete<any>(
      SERVER_URL + '/feedbacks/' + encodeURIComponent(id)
    );

  }

}