import { Component, OnInit } from "@angular/core";
import { MaterialModule } from "../../material/material.module";
import { constants } from "../../Constants/constants";
import { Sib1 } from "./sib1/sib1";
import { Sib2 } from "./sib2/sib2";

@Component({
    selector:'app-sibling',
    templateUrl:'./sibling.html',
    styleUrl:'./sibling.scss',
    imports:[MaterialModule, Sib1, Sib2]
})
export class Sibling implements OnInit{
    const = constants;
    constructor(){

    }

    ngOnInit(): void {
        
    }
}