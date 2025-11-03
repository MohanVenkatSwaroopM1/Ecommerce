import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../../service/auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class GuardCustService {

  constructor(private router: Router, private userService: AuthService) { }
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
      if (this.userService.isUserLoggedIn() && this.userService.isUserNotAdmin()) {
          console.log("return true:");
          return true;
      } else if (this.userService.isUserLoggedIn() && !this.userService.isUserNotAdmin()) {
          alert("Not authorized");
          return false;
      }
      else {
          this.router.navigate(['login']);
          return false;
      }
  }
}
