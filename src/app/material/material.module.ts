import { CommonModule } from "@angular/common";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { MatDividerModule } from "@angular/material/divider";
import { Reusablemarquee } from "../ReusableComponents/reusablemarquee/reusablemarquee";

@NgModule({
    imports:[
       MatButtonModule,
       MatIconModule,
       CommonModule,
       MatCardModule,
       MatSidenavModule,
       ReactiveFormsModule,
       MatFormFieldModule,
       MatInputModule,
       MatSlideToggleModule,
       MatCheckboxModule,
       MatDividerModule,
       Reusablemarquee
    ],
    exports:[
       MatButtonModule,
       MatIconModule,
       CommonModule,
       MatCardModule,
       MatSidenavModule,
       ReactiveFormsModule,
       MatFormFieldModule,
       MatInputModule,
       MatSlideToggleModule,
       MatCheckboxModule,
       MatDividerModule,
       Reusablemarquee
    ],
    providers:[
          
    ],
    schemas:[
        CUSTOM_ELEMENTS_SCHEMA,
        NO_ERRORS_SCHEMA
    ]
})
export class MaterialModule{

}