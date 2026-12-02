import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { Observable } from 'rxjs';
import { SERVER_URL } from '../config/configuration';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }

  register(user: User): Observable<any> {
    return this.http.post<any>(SERVER_URL + "/auth/register", user)
  }

  login(user: User): Observable<any> {
    return this.http.post<any>(SERVER_URL + "/auth/login", user)
  }
  allusers(): Observable<any> {
    return this.http.get(SERVER_URL + "/auth/users")
  }
  searchuser(email: any): Observable<any> {
    return this.http.get(SERVER_URL + "/auth/users/" + email)
  }
}
