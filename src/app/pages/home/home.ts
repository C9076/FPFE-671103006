import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarService } from '../../services/car-service';

declare var bootstrap: any;

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})

export class Home {

  pictures: any[] = [];

  constructor(private carService: CarService){}

  ngOnInit(){

    this.carService.getAll().subscribe((res:any)=>{

      this.pictures = res.data;

      setTimeout(()=>{

        const element = document.querySelector('#homeSlide');

        if(element){
          new bootstrap.Carousel(element,{
            interval:2000,
            ride:'carousel'
          });
        }

      },100);

    });

  }

}