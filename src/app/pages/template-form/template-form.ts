import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css',
})
export class TemplateForm {

  empObj={
    empName:'',
    empRole:'',
    empId:'',
    empSalary:0,
    empPhone:'',
    empIsActive:false
  }

  onSubmit(){
    console.log(this.empObj);
  }
}
