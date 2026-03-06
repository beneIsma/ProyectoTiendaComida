import {Component, OnInit, output} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {AuthService} from "../../../../core/services/usuarios/auth.service";
import {CiudadesService} from "../../../../core/services/ciudades/ciudades.service";
import {checkPasswordValidator} from "../../../../core/validators/password.validator";
import {NgClass} from "@angular/common";
import {EmailValidator} from "../../../../core/validators/email.validator";
import {EdadValidator2} from "../../../../core/validators/edad.validator";
import {AlertasService} from "../../../../core/utils/alertas.service";

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,
    NgClass
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register implements OnInit  {

  registerForm: FormGroup;
  ciudades: {nombre: string, slug: string}[] = []
  cambiarForm = output<boolean>();
  fnToggleLoginHeader = output();

  constructor(
      private formBuilder: FormBuilder,
      private authService: AuthService,
      private ciudadesService: CiudadesService,
      private alertasService: AlertasService,
      ) {
    this.registerForm = this.formBuilder.group({
      "nombre": ["", [Validators.required]],
      "apellidos": ["", [Validators.required]],
      "email": ["", [Validators.required, EmailValidator]],
      "password1": ["", [Validators.required, Validators.minLength(6), checkPasswordValidator]],
      "password2": ["", [Validators.required, Validators.minLength(6), checkPasswordValidator]],

      "direccion": ["", [Validators.required]],
      "telefono": ["", [Validators.required]],
      "edad": ["", [Validators.required, EdadValidator2(16, 70)]],
      "ciudad": ["", [Validators.required]],
      "pais": ["", [Validators.required]],
    })
  }

  ngOnInit() {
    this.ciudadesService.getCiudades().subscribe({
      next: (data) => {
        this.ciudades = data.data;
      },
      error: (err) => {
        console.log(err)
      },
    })
  }

  registrarme() {
    if (this.registerForm.invalid) {
      alert("Formulario no válido");
      return;
    }

    this.alertasService.showLoader("Registrando...")

    this.authService.registro(this.registerForm.value).subscribe({
      next: (data) => {
        this.alertasService.hide()
        this.alertasService.alert(
            "Cuenta creada correctamente",
            "Su cuenta ha sido creada correctamente. Inicie sesión para acceder a su panel de control",
            "success",
        )
        this.registerForm.reset();
      },
      error: (err) => {
        this.alertasService.hide()
        this.alertasService.popupErrores(err)
      }
    })

  }

}
