import { Component, Inject, OnInit } from "@angular/core";
import { Connservice } from "../../../services/connservice";
import { MaterialModule } from "../../../material/material.module";

@Component({
    selector: 'app-sib1',
    templateUrl: './sib1.html',
    styleUrl: './sib1.scss',
    imports: [MaterialModule]
})
export class Sib1 implements OnInit {

    subjectvalue = 0;
    signalvalue = 0;
    // connection = @Inject(Connservice);
    constructor(private connService: Connservice) {

    }

    ngOnInit(): void {

    }

    Increment(flag: any) {
        if (flag == 'subject') {
            this.subjectvalue = this.subjectvalue + 1;
            this.connService.siblingonedata$.next(this.subjectvalue);
        }
        if (flag == 'signal') {
            this.signalvalue = this.signalvalue + 1;
            this.connService.sibsignalvalue.update(value => value = this.signalvalue);
        }
    }

    Decrement(flag: any) {
        if (flag == 'subject') {
            this.subjectvalue = this.subjectvalue - 1;
            this.connService.siblingonedata$.next(this.subjectvalue);
        }

        if (flag == 'signal') {
            this.signalvalue = this.signalvalue - 1;
            this.connService.sibsignalvalue.update(value => value = this.signalvalue);
        }

    }
}