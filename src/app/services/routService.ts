import { Injectable, signal } from "@angular/core";

@Injectable({
    providedIn:'root'
})
export class RoutService{

canActivateflag = signal(false);

}