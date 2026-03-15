import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth-service';
import { AdminClass } from '../classes/admin-class';

@Injectable({
  providedIn: 'root',
})
export class AdminService {

  private apiUrl: string = 'http://localhost:3000/admin';

  constructor(private http: HttpClient, private authService: AuthService) {}

  // สร้าง header ที่มี token
  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  // CREATE
  public add(admin: AdminClass): Observable<any> {
    return this.http.post(this.apiUrl, admin, {
      headers: this.getHeaders(),
      observe: 'response'
    });
  }

  // READ
  public getAll(): Observable<any> {
    return this.http.get(this.apiUrl, {
      headers: this.getHeaders()
    });
  }

  // UPDATE
  public update(admin: AdminClass): Observable<any> {
    return this.http.put(this.apiUrl + '/' + admin.adminID, admin, {
      headers: this.getHeaders(),
      observe: 'response'
    });
  }

  // DELETE
  public delete(adminId: string): Observable<any> {
    return this.http.delete(this.apiUrl + '/' + adminId, {
      headers: this.getHeaders(),
      observe: 'response'
    });
  }

}