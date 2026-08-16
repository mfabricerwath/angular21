import { Component, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-control-flow',
  imports: [FormsModule],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css',
})
export class ControlFlow {
isShowTextbox: boolean=false;
showSuccessLabel: WritableSignal<boolean> = signal(true);
age:number=0; 
courses:String[]=["Angular","React"];

depList=[
{name:"HR",id:101},
{name:"IT",id:404}
];

taggleLabelVisibility() {
this.showSuccessLabel.set(!this.showSuccessLabel());
}
}
