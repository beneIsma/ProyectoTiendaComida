import { HttpInterceptorFn } from '@angular/common/http';
import {inject} from "@angular/core";
import {AuthCookieService} from "../services/cookies/auth-cookie.service";
import {WEB_VARS} from "../../constants/WebVars";

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const cookieService = inject(AuthCookieService);
  const token = cookieService.get(WEB_VARS.TOKEN)

  req = req.clone({
    setHeaders: {
      "Authorization": (token) ? `Bearer ${token}` : "",
      'Accept': 'application/json',
    }
  })

  return next(req);
};
