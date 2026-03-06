from django.db import models
from django.utils.text import slugify
from django.core.exceptions import ValidationError


class Category(models.Model):
    nombre = models.CharField(max_length=50, unique=True, null=False, blank=False, verbose_name="Nombre",
                              help_text="(Obligatorio)")
    slug = models.SlugField(unique=True, null=True, blank=True, verbose_name="Slug")
    creado = models.DateTimeField(auto_now_add=True, verbose_name="Fecha de creación")
    modificado = models.DateTimeField(auto_now=True, verbose_name="Fecha de actualización")

    class Meta:
        db_table = "categories"
        verbose_name = "Categoria"
        verbose_name_plural = "Categorías"

    def __str__(self):
        return f"[Nombre: {self.nombre}]"

    def save(self, *args, **kwargs):
        if not self.slug:
            prov = slugify(self.nombre)  # perrito-caliente
            cont = 1
            while Category.objects.filter(slug=prov).exists():
                prov = slugify(self.nombre) + "-" + str(cont)  # perrito-caliente-1
                cont = cont + 1
            self.slug = prov
        categoria = Category.objects.filter(nombre=self.nombre).first()
        if categoria and categoria.id != self.id:
            raise ValidationError({"nombre": ["Ya existe un campo con este nombre"], })
        super().save(*args, **kwargs)
