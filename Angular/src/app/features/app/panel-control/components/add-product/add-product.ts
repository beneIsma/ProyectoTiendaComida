import {Component, input, OnInit, output, signal} from '@angular/core';
import {ProductosService} from "../../../../../core/services/productos/productos.service";
import {AlertasService} from "../../../../../core/utils/alertas.service";
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";

type CategoriasType = {
    nombre: string;
    slug: string;
}

@Component({
    selector: 'app-add-product',
    imports: [
        ReactiveFormsModule,
        FormsModule,
    ],
    templateUrl: './add-product.html',
    styleUrl: './add-product.scss',
    standalone: true,
})
export class AddProduct implements OnInit {

    ultimoValorFn = output<string>()

    cambiarValorEscrito(event: Event) {
        const input = event.target as HTMLInputElement;
        this.ultimoValorFn.emit(input.value)
    }

    closeModal = output();
    categorias = signal<CategoriasType[]>([])

    nombreProducto = input<string>("");

    productoForm: FormGroup;
    imagenSeleccionada: File | null = null;

    constructor(
        private productosService: ProductosService,
        private alertasService: AlertasService,
        private formBuilder: FormBuilder,
    ) {
        this.productoForm = this.formBuilder.group({
            nombre: ['', [Validators.required]],
            precio: ['', [Validators.required]],
            categoria: ['', [Validators.required]],
            descripcion: [''],
        })
    }

    ngOnInit() {
        this.alertasService.showLoader()
        this.productosService.getCategorias().subscribe({
            next: response => {
                this.categorias.set(response.data)
            },
            error: err => {

            },
            complete: () => {
                this.alertasService.hide()
            }
        })
    }

    asignarImagen(event: Event) {
        const input = event.target as HTMLInputElement; // ["hamburguesa.png", ..]
        if (input.files && input.files?.length) {
            this.imagenSeleccionada = input.files[0];
        }
    }

    crearProducto() {

        if (this.productoForm.invalid || !this.imagenSeleccionada) {
            this.alertasService.alert(
                "Datos no válidos",
                "El formulario del producto no ha sido completado correctamente",
                "warning"
            )
            return;
        }

        const formData = new FormData();

        formData.append("nombre", this.productoForm.value.nombre)
        formData.append("precio", this.productoForm.value.precio)
        formData.append("categoria", this.productoForm.value.categoria)
        formData.append("descripcion", this.productoForm.value.descripcion)
        formData.append("imagen", this.imagenSeleccionada)
        /*
        * formData = {
        *   nombre: "nombre form",
        *   precio: "precio form",
        *   categoria: "categoria form",
        *   descripcion: "descripcion form",
        *   imagen: imagenSubida en formato - file,
        * }
        * */
        this.alertasService.showLoader("Creando producto")
        this.productosService.createProducto(formData).subscribe({
            next: () => {
                this.alertasService.hide()
                this.alertasService.alert(
                    "Producto creado",
                    "Se ha creado correctamente",
                    "success"
                )
                this.closeModal.emit()
            },
            error: () => {
                this.alertasService.hide()
                this.alertasService.alert(
                    "Ops.. ",
                    "Ha ocurrido un error desconocido.",
                    "error"
                )
            }
        })
    }

}









