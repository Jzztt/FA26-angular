import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const API = "http://localhost:3000/";

export interface IStudent {
  id: number;
  name: string;
  email: string;
  mssv: string;
}

@Injectable({
  providedIn: 'root',
})
export class Student {
  constructor( private http: HttpClient) {}

  createStudent(student: Omit<IStudent, 'id'>): Observable<IStudent> {
    return this.http.post<IStudent>(`${API}students`, student);
  }

  fetchStudents(): Observable<IStudent[]> {
    return this.http.get<IStudent[]>(`${API}students`);
  }

}
