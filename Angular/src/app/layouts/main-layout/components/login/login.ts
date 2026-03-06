import {Component, OnInit, output, signal} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {NgClass} from "@angular/common";
import {AuthService} from "../../../../core/services/usuarios/auth.service";
import {Register} from "../register/register";
import {AuthCookieService} from "../../../../core/services/cookies/auth-cookie.service";
import {SessionStorageService} from "../../../../core/services/sessions/session-storage.service";
import {AlertasService} from "../../../../core/utils/alertas.service";
import {Router} from "@angular/router";
import {AutoFocus} from "../../../../shared/directives/auto-focus";

type DatosDeEnvio = { email?: string, telefono?: string, password: string };

@Component({
    selector: 'app-login',
    imports: [
        ReactiveFormsModule,
        NgClass,
        Register,
        AutoFocus
    ],
    templateUrl: './login.html',
    styleUrl: './login.scss',
    standalone: true
})
export class Login {

    fnToggleLoginHeader = output();
    formLogin: FormGroup;

    esCorreo: boolean = true;
    esLogin: boolean = true;


    constructor(
        private formBuilder: FormBuilder,
        private authService: AuthService,
        private authCookieService: AuthCookieService,
        private sessionStorageService: SessionStorageService,
        private alertasService: AlertasService,
        private router: Router,
    ) {
        this.formLogin = this.formBuilder.group({
            "email": ["", [Validators.email, Validators.minLength(5)]],
            "telefono": ["", [Validators.maxLength(11)]],
            "password": ["", [Validators.required, Validators.minLength(5)]],
        })
    }


    iniciarSesion() {
        if (this.formLogin.invalid) {
            alert("Formulario no válido");
            return;
        }

        if (this.formLogin.value.email === "" && this.formLogin.value.telefono === "") {
            alert("Falta un usuario para entrar")
            return;
        }

        const datosParaEnviar: DatosDeEnvio = { // -> Datos para enviar al BACK END
            email: this.formLogin.value.email,
            telefono: this.formLogin.value.telefono,
            password: this.formLogin.value.password
        }

        this.alertasService.showLoader("Iniciando sesión...")
        this.authService.login(datosParaEnviar).subscribe({
            next: (response) => {
                this.authCookieService.set("tienda_online_token", response.data.token)
                this.authCookieService.set("tienda_online_refresh_token", response.data.refreshToken)

                const datos: any = {
                    email: response.data.email,
                    nombre: response.data.nombre,
                    telefono: response.data.telefono,
                    rol: response.data.role,
                }
                this.sessionStorageService.set("tienda_online_datos", datos);
                this.alertasService.hide()
                this.fnToggleLoginHeader.emit()
                this.router.navigate(["/app"]);
            },
            error: (err) => {
                this.alertasService.hide()
                this.alertasService.popupErrores(err)
            }
        })
    }

    changeFnToggleLoginHeaderFromRegister() {
        this.fnToggleLoginHeader.emit();
    }

    cambiarInput(val: boolean) {
        this.esCorreo = val;
        if (!this.esCorreo) {
            this.formLogin.patchValue({email: ""})
        } else {
            this.formLogin.patchValue({telefono: ""})
        }
    }

    cambiarForm(val: boolean) {
        this.esLogin = val;
    }


}
