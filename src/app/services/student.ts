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
  constructor(private http: HttpClient) { }


  fetchStudents(): Observable<IStudent[]> {
    return this.http.get<IStudent[]>(API + "students");
  }

  getStudentById(id: number): Observable<IStudent>{
    return this.http.get<IStudent>(API + "students/" + id)
  }

  createStudent(student: Omit<IStudent, 'id'>): Observable<IStudent> {
    return this.http.post<IStudent>(`${API}students`, student);
  }

  updateStudent(student: Omit<IStudent, 'id'>, id: number): Observable<IStudent> {
    return this.http.put<IStudent>(API + "students/" + id, student);
  }

  deleteStudent(id: number): Observable<IStudent> {
    return this.http.delete<IStudent>(API + "students/" + id);
  }

}
