import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-reusablemarquee',
  imports: [],
  templateUrl: './reusablemarquee.html',
  styleUrl: './reusablemarquee.scss'
})
export class Reusablemarquee implements OnInit{

  @Input() defination = '';

  constructor(){}

  ngOnInit(): void {
    
  }

}
