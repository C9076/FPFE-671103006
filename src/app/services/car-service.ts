import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth-service';
import { CarClass } from '../classes/car-class';

@Injectable({
  providedIn: 'root',
})
export class CarService {

  private apiUrl: string = 'http://localhost:3000/car';

  constructor(private http: HttpClient, private authService: AuthService) {}

  // สร้าง header ที่มี token
  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  // CREATE
  public add(car: CarClass): Observable<any> {
    return this.http.post(this.apiUrl, car, {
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
  public update(car: CarClass): Observable<any> {
    return this.http.put(this.apiUrl + '/' + car.carID, car, {
      headers: this.getHeaders(),
      observe: 'response'
    });
  }

  // DELETE
  public delete(carId: string): Observable<any> {
    return this.http.delete(this.apiUrl + '/' + carId, {
      headers: this.getHeaders(),
      observe: 'response'
    });
  }

}