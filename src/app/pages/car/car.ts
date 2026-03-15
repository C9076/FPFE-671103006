import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CarClass } from '../../classes/car-class';
import { CarService } from '../../services/car-service';

@Component({
  selector: 'app-car',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './car.html',
  styleUrl: './car.css',
})
export class Car implements OnInit {
  car: CarClass = new CarClass();
  cars: CarClass[] = [];

  carForm!: FormGroup;

  isEdit: boolean = false;

  constructor(private carService: CarService, private formBuilder: FormBuilder) {
    this.createFormControl();
  }
  ngOnInit(): void {
    // Get Data
    this.getData();
  }

  private getData(): void {
    this.carService.getAll().subscribe(res => {
      console.log(res);
      this.cars = res.data;
    });
  }

  private createFormControl(): void {
    // set rule for varlidation
    this.carForm = this.formBuilder.group({
      carIdFormControl: ['', [Validators.required, Validators.pattern('^[0-9]*$')]],
      carModelFormControl: ['', [Validators.required, Validators.minLength(5)]],
      priceFormControl: ['', Validators.required],
      statusFormControl: ['', Validators.required],
      carPictureFormControl: ['', Validators.required]
    });
  }

  public isInvalid(contorlName: string): boolean {
    const control = this.carForm.get(contorlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  create(): void {
    this.carService.add(this.car).subscribe({
      next: (res) => {
        if (res.status === 201) {
          alert('NEW Car Data Inserted.');
          this.getData();
          this.resetForm();
        } else {
          console.error('ERROR: can not insert');
        }
      }, 
      error: (err) => {
        console.error('ERROR', err.status);
      }
    })
    alert('NEW Car Data Inserted.');
    this.car = new CarClass();
  }

  public selectCar(selectedCar: CarClass): void {
    this.car = new CarClass();
    this.car = selectedCar;
    this.carForm.patchValue({
      carIdFormControl: this.car.carID,
      carModelFormControl: this.car.carModel,
      priceFormControl: this.car.price,
      statusFormControl: this.car.status,
      carPictureFormControl: this.car.carPicture
    });
    this.isEdit = true;
  }

  public delete(selectedCar: any): void {
    if (confirm('Delete ?')) {
    // // หา Index ของข้อมูลที่จะลบ
    // const deletedIndex = this.cars.indexOf(selectedCar);
    // // ลบข้อมูลตาม Index
    // this.cars.splice(deletedIndex, 1);
    this.carService.delete(selectedCar.carID).subscribe(res => {
      if (res.status === 200) {
        alert('Car Delete');
        this.getData();
      } else if (res.status === 404){
        alert(res.body.msg);
      } else {
        console.error('ERROR');
      }
      this.resetForm();
    });
    }
  }

  public onSubmit(): void {
    console.log(this.carForm.value);
    const carForm = this.carForm.value;
    this.car = new CarClass;
    this.car.carID = carForm.carIdFormControl;
    this.car.carModel = carForm.carModelFormControl;
    this.car.price = carForm.priceFormControl;
    this.car.status = carForm.statusFormControl;
    this.car.carPicture = carForm.carPictureFormControl;
    if (this.isEdit) {
      // update
      this.updateCar();
    } else {
      this.create();
    }
  }

  private updateCar(): void {
    this.carService.update(this.car).subscribe(res => {
      if (res.status === 200) {
        alert(res.body.msg);
        this.getData();
      } else {
        console.error('ERROR');
      }
    });
  }

  public resetForm(): void {
    this.car = new CarClass();
    this.carForm.reset();
  }

}
