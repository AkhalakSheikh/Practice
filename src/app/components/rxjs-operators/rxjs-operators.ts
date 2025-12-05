import { ChangeDetectorRef, Component, OnInit, signal } from '@angular/core';
import { MaterialModule } from '../../material/material.module';
import { HttpClient } from '@angular/common/http';
import { forkJoin, mergeMap, of, switchMap, toArray } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-rxjs-operators',
  imports: [MaterialModule],
  templateUrl: './rxjs-operators.html',
  styleUrl: './rxjs-operators.scss'
})
export class RxjsOperators implements OnInit {
  mapcount = signal(1);
  filtercount = signal(1);
  fuserflag = signal(false);
  muserflag = signal(false);
  cuserflag = signal(false);


  arr: any[] = [];
  maparr: any[] = [];
  filterarr: any[] = [];
  forkUserdata: any[] = [];
  meargUserdata: any[] = [];
  concatUserdata: any[] = [];

  constructor(private http: HttpClient, private cd: ChangeDetectorRef, private snakbar: MatSnackBar) { }

  ngOnInit(): void {
    for (let i = 0; i <= 100; i++) {
      this.arr.push(i);
    }
  }

  getdata(key: string, value: string) {
    switch (key) {
      case 'map':
        if (value == '+') {
          this.mapcount.update(value => value + 1);
          this.maparr = [];
          this.maparr = this.arr.map((val: any) => {
            if (val % this.mapcount() == 0) {
              return val;
            } else {

            }
          });
        } else if (value == '-') {
          this.mapcount.update(value => value - 1);
          this.maparr = [];
          this.maparr = this.arr.map((val: any) => {
            if (val % this.mapcount() == 0) {
              return val;
            } else {

            }
          });
        }
        break;
      case 'filter':
        if (value == '+') {
          this.filtercount.update(value => value + 1);
          this.filterarr = [];
          this.filterarr = this.arr.filter((val: any) => {
            if (val % this.filtercount() == 0) {
              return val;
            }
          });
        } else if (value == '-') {
          this.filtercount.update(value => value - 1);
          this.filterarr = [];
          this.filterarr = this.arr.filter((val: any) => {
            if (val % this.filtercount() == 0) {
              return val;
            }
          });
        }
        break;

    }
  }

  getforkUsers() {
    forkJoin([
      this.http.get('https://jsonplaceholder.typicode.com/users/1'),
      this.http.get('https://jsonplaceholder.typicode.com/users/2'),
      this.http.get('https://jsonplaceholder.typicode.com/users/3'),
      this.http.get('https://jsonplaceholder.typicode.com/users/4')
    ]).subscribe((res: any) => {
      this.forkUserdata = res;
      this.snakbar.open('user fetched click on show user', 'ok')
    })
  };

  getMeargUser() {
    const indexes = of(1, 2, 3, 4);

    indexes.pipe(
      mergeMap(id => this.http.get('https://jsonplaceholder.typicode.com/users/' + id)),
      toArray()
    ).subscribe((res: any) => {
      console.log(res);
      this.meargUserdata = res;
      this.snakbar.open('user fetched click on show user', 'ok');
    })
  };

  getConcatUser() {
    const indexes = of(1, 2, 3, 4);

    indexes.pipe(
      mergeMap(id => this.http.get('https://jsonplaceholder.typicode.com/users/' + id)),
      toArray()
    ).subscribe((res: any) => {
      console.log(res);
      this.concatUserdata = res;
      this.snakbar.open('user fetched click on show user', 'ok');
    })
  }

  showuser(flag: boolean, type: string) {
    if (this.forkUserdata.length > 0 && type == 'fork') {
      this.fuserflag.update(value => value = flag);
    }
    if (this.meargUserdata.length > 0 && type == 'mearg') {
      this.muserflag.update(value => value = flag);
    }
    if (this.concatUserdata.length > 0 && type == 'concat') {
      this.cuserflag.update(value => value = flag);
    }
  }

  hideUsers(flag: boolean, type: string) {
    if (this.forkUserdata.length > 0 && type == 'fork') {
      this.fuserflag.update(value => value = flag);
    }
    if (this.meargUserdata.length > 0 && type == 'mearg') {
      this.muserflag.update(value => value = flag);
    }
    if (this.concatUserdata.length > 0 && type == 'concat') {
      this.cuserflag.update(value => value = flag);
    }
  }

}
