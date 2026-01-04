import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class Connservice {

  sibsignalvalue = signal(0);

  siblingonedata$ = new BehaviorSubject(0);
  sib1data$ = this.siblingonedata$.asObservable();

  siblingtwodata$ = new BehaviorSubject(0);
  sib2data$ = this.siblingonedata$.asObservable();

}
