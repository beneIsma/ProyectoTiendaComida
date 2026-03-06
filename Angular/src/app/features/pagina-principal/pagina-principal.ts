import {Component, OnInit, signal} from '@angular/core';
import {ProductosService} from "../../core/services/productos/productos.service";
import {AlertasService} from "../../core/utils/alertas.service";
import {NgClass} from "@angular/common";
import {CarritoService} from "../../core/services/com/carrito.service";
import {CategoriasInterface, ProductoInterface} from "../../core/interfaces/productos";
import {ContadorService} from "../../core/services/contador/contador.service";

/*
*
* Diseñar: https://onsus-reactjs.vercel.app/
*
* - Imagen larga: 3ra sección de la página
* - Debajo de la imagen una sección de los productos. Disposición de estos, de 4x4. {imagen, título de producto, precio, botón de añadir al carrito} (intentad hacerlo con directiva for)
*
* */


@Component({
    selector: 'app-pagina-principal',
    imports: [
        NgClass
    ],
    templateUrl: './pagina-principal.html',
    styleUrl: './pagina-principal.scss',
    standalone: true
})
export class PaginaPrincipal implements OnInit {

    productos = signal<ProductoInterface[]>([])
    // copyProductos = signal<ProductoInterface[]>([])

    categorias = signal<CategoriasInterface[]>([])

    contadorN = signal<number>(0)


    constructor(
        private productosService: ProductosService,
        private alertasService: AlertasService,
        private carritoService: CarritoService,
        private contadorService: ContadorService,
    ) {
        this.contadorService.contadorB$.subscribe(contador => {
            this.contadorN.set(contador);
        })
    }

    ngOnInit() {
        this.alertasService.showLoader()
        setTimeout(() => {
            this.productosService.getProductos().subscribe({
                next: response => {
                    this.productos.set(response.data);
                    // this.copyProductos.set(response.data);
                },
                error: error => {
                    console.log(error);

                },
                complete: () => {
                    this.alertasService.hide()
                }
            })

            this.productosService.getCategorias().subscribe({
                next: response => {
                    this.categorias.set(response.data)
                },
                error: error => {
                    console.log(error);
                }
            })
        }, 1500)
    }

    optCategoria: string = "todos"

    changeCategory(slug: string) {

        // this.copyProductos.set(this.productos())

        if (this.optCategoria == slug) {
            this.optCategoria = "todos"
        } else {
            this.optCategoria = slug

            // let p = this.productos().filter(producto => {
            //     return producto.slug_categoria === this.optCategoria
            // })
            //
            // this.copyProductos.set(p)
        }
    }

    addCarrito(nombre: string) {
        this.carritoService.verNombreProducto()
    }


}
