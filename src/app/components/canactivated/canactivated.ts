import { Component } from '@angular/core';
import { constants } from '../../Constants/constants';
import { MaterialModule } from '../../material/material.module';

@Component({
  selector: 'app-canactivated',
  imports: [MaterialModule],
  templateUrl: './canactivated.html',
  styleUrl: './canactivated.scss'
})
export class Canactivated {
const = constants;
}
