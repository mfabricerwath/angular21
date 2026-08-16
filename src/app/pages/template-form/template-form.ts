import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';  // ← IMPORT THIS FOR *ngIf

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule  // ← REQUIRED for *ngIf, *ngFor, json pipe, etc.
  ],
  templateUrl: './template-form.html',
  styleUrls: ['./template-form.css']
})
export class TemplateForm {
  empObj = {
    empName: '',
    empRole: '',
    empId: '',
    empSalary: 0,
    empPhone: '',
    empIsActive: false
  };
}