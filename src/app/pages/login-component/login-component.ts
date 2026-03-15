import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-component',
  imports: [FormsModule, CommonModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  loginData = {
    adminID: '',
    password: ''
  }

  constructor(private authService: AuthService, private router: Router) {}

  public login(): void {
    console.log('Login Data: ', this.loginData);
    this.authService.login(this.loginData).subscribe(res => {
      if (res.status === 200) { // login สำเร็จ
        this.router.navigateByUrl('/home');
        console.log(res.message);
      } else if (res.status === 400) { 
        alert('Password ไม่ถูกต้อง');
      } else if (res.status === 404) { 
        alert('Teacher ID ไม่มี');
      } else {
        alert('เกิดข้อผิดพลาดในการเข้าสู่ระบบ: ' + res.message);
      }
    });
  }

}
