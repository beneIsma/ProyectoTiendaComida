from django.db import models
from django.utils.text import slugify


class Ciudad(models.Model):
    nombre = models.CharField(max_length=30, null=False, blank=False, verbose_name="Nombre de la ciudad")
    slug = models.SlugField(max_length=30, null=False, blank=False, verbose_name="Slug")

    class Meta:
        db_table = 'ciudades'
        verbose_name = '4. Ciudad'
        verbose_name_plural = '4. Ciudades'
        ordering = ['nombre']

    def save(self, *args, **kwargs):
        """
        __SLUGIFY__
        * Si el nombre tiene tilde, quita la tilde y deja la vocal normal.
        * Si el nombre contiene un carácter extraño (por ejemplo, ñ, ...) la quita y pone la letra equivalente.
        * Si el nombre tiene espacios los quita y una las palabras con -
        """
        self.slug = slugify(self.nombre)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nombre
