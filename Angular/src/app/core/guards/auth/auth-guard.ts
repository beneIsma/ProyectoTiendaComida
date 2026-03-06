import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {AuthCookieService} from "../../services/cookies/auth-cookie.service";
import {WEB_VARS} from "../../../constants/WebVars";

/*
*
*   juan.camilo.quiroz@profesorado.epsum.school
*   CamiloEpsum
*
* */

export const authGuard: CanActivateFn = (route, state) => {

    const router = inject(Router)

    let cookiesService = inject(AuthCookieService);
    const token = cookiesService.get(WEB_VARS.TOKEN);

    /*
    *
    * Si existe el token, true (Dejamos acceder, true)
    * No existe, lo enviamos a page-not-found y no dejamos acceder (false)
    *
    * */

    if (token) {
        return true;
    } else {
        router.navigate(['/page-not-found'])
        return false;
    }

};
