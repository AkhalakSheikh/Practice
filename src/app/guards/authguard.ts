import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivate, GuardResult, MaybeAsync, RouterStateSnapshot } from "@angular/router";
import { RoutService } from "../services/routService";
import { MatSnackBar } from "@angular/material/snack-bar";



@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private routservice: RoutService, private snakbar: MatSnackBar) {
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (!this.routservice.canActivateflag()) {
      this.snakbar.open('first activate the rout using canactivate checkbox', 'ok')
    }
    return this.routservice.canActivateflag();
  }

}