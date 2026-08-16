import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.html',
  styleUrl: './signals.css',
})
export class Signals {
 // depName = "HR";
depName = signal("HR");
depId = signal(111);

emp=signal ({name:'Mugisha' ,birthYear:1988,id:101});

depList = signal ([
  {name:'HR',id:111},
  {name:'IT',id:112},
  {name:'Finance',id:113},
  {name:'Marketing',id:114},
  {name:'Sales',id:115},
]); 

  constructor(){
    console.log("before: " + this.depName());
    setTimeout(() => {
      this.depName.set("IT");
      console.log("after: " +this.depName());
    }, 2000);
  }
}
