import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

const API = "http://localhost:3000/";

interface ILoginPayload {
  email: string;
  password: string;
}
interface IRegisterPayload extends ILoginPayload { }

@Injectable({
  providedIn: 'root',
})


export class Auth {
  constructor(private http: HttpClient) { }

  login(payload: ILoginPayload) { }

  register(payload: IRegisterPayload) {
    return this.http.post(API + 'register', payload);
  }
}
