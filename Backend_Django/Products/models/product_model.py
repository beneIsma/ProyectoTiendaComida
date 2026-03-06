from django.core.exceptions import ValidationError
from django.db import models
from django.utils.text import slugify


class Product(models.Model):
    nombre = models.CharField(max_length=100, null=False, blank=False, unique=True, verbose_name="Nombre")
    precio = models.DecimalField(max_digits=10, decimal_places=2, null=False, blank=False, verbose_name="Precio")

    categoria = models.ForeignKey("Category", on_delete=models.SET_NULL, null=True, blank=True,
                                  verbose_name="Categoria")

    descripcion = models.TextField(verbose_name="descripción", max_length=500)
    slug = models.SlugField(max_length=100, unique=True, null=True, blank=True, verbose_name="Slug")
    is_active = models.BooleanField(default=True, verbose_name="¿Está activo?")
    creado = models.DateTimeField(auto_now_add=True, verbose_name="Fecha de creación")
    actualizado = models.DateTimeField(auto_now=True, verbose_name="Fecha de actualización")

    class Meta:
        db_table = 'products'
        verbose_name = "Producto"
        verbose_name_plural = "Productos"
        ordering = ['-categoria__nombre', '-nombre']

    def __str__(self):
        return f"[PRODUCTO: {self.nombre} - {self.precio} - {self.categoria.nombre}]"

    def save(self, *args, **kwargs):
        if not self.slug:
            prov = slugify(self.nombre)
            cont = 1
            while Product.objects.filter(slug=prov).exists():
                prov = slugify(self.nombre) + "-" + str(cont)
                cont = cont + 1
            self.slug = prov
        producto = Product.objects.filter(nombre=self.nombre).first()
        if producto and producto.id != self.id:
            raise ValidationError({"nombre": ["Ya existe un producto con este nombre"], })
        super().save(*args, **kwargs)
