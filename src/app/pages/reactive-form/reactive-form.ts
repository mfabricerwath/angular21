import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { minLength, required } from '@angular/forms/signals';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm {
empForm : FormGroup=new FormGroup(
  {
    name: new FormControl("",[Validators.required,Validators.minLength(4),Validators.maxLength(20)]),
    role:new FormControl(""),
    departement: new FormControl(""),
    salary:new FormControl(0)
  }
)
}
