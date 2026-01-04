import { Component, OnInit } from "@angular/core";
import { Connservice } from "../../../services/connservice";
import { MaterialModule } from "../../../material/material.module";

@Component({
    selector:'app-sib2',
    templateUrl:'./sib2.html',
    styleUrl:'./sib2.scss',
    imports:[MaterialModule]
})
export class Sib2 implements OnInit{

    subjectvalue:any;
    signalvalue:any;

    constructor(public connService: Connservice){

    }

    ngOnInit(): void {
        this.connService.sib1data$.subscribe((res)=>{
           this.subjectvalue = res;
        });
        this.signalvalue = this.connService.sibsignalvalue();
    }
}