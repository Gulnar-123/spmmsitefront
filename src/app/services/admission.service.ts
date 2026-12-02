import { HttpClient } from '@angular/common/http';

import { Injectable } from '@angular/core';

import { Admission } from '../models/admission';

import { Observable } from 'rxjs';

import { SERVER_URL } from '../config/configuration';

@Injectable({
  providedIn: 'root'
})

export class AdmissionService {

  constructor(private http: HttpClient) { }


  // Add Admission

  addadmission(adm: Admission): Observable<any> {

    return this.http.post<any>(
      SERVER_URL + "/admissions",
      adm
    );

  }


  // Get All Admissions

  alladmissions(): Observable<any> {

    return this.http.get<any>(
      SERVER_URL + "/admissions"
    );

  }


  // Search Admission

  searchadmission(em: string): Observable<any> {

    return this.http.get<any>(
      SERVER_URL + "/admissions/" + encodeURIComponent(em)
    );

  }


  // Delete Admission

  deleteadmission(em: string): Observable<any> {

    return this.http.delete<any>(
      SERVER_URL + "/admissions/" + encodeURIComponent(em)
    );

  }


  // Update Admission

  updateadmission(em: string, adm: Admission): Observable<any> {

    return this.http.put<any>(
      SERVER_URL + "/admissions/" + encodeURIComponent(em),
      adm
    );

  }

}