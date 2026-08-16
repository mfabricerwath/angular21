import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {

  deptName: string = "";
  className:string = "danger";
  inputType: string = "checkbox";

  showMessage()  {
alert("Hello Angular");
}

cityChange(){
  alert("City Changed");
}
}
