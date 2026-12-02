import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SERVER_URL } from '../config/configuration';
import { Contactus } from '../models/contactus';

@Injectable({
  providedIn: 'root'
})
export class ContactusService {

  constructor(private http: HttpClient) { }

  addcontactus(adm: Contactus): Observable<any> {
    return this.http.post<any>(SERVER_URL + "/contacts", adm)
  }
  allcontactuss(): Observable<any> {
    return this.http.get<any>(SERVER_URL + "/contacts")
  }

  deletecontactus(em: any): Observable<any> {
    return this.http.delete<any>(SERVER_URL + "/contacts/" + em)
  }
}
