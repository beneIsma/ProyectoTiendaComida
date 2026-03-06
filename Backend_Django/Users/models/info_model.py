## Tipos de relaciones
"""
1:1 -> OneToOneField ->

1:N -> ForeignKey ->
Podemos hacer la vinculación a la hora de ir creando también el otro valor. A la hora de ir creando el usuario,
podemos vincularlo directamente con el rol.

N:M -> ManyToManyField


INFO PERSONAL CAMPOS:
- teléfono
- dirección
- ciudad: select
- pais: select
- edad
"""

from django.db import models


class PaisesChoices(models.TextChoices):
    SPAIN = "ES", "ESPAÑA"
    FRANCE = "FR", "FRANCIA"
    ENGLAND = "EN", "INGLATERRA"


class InfoPersonal(models.Model):
    telefono = models.CharField(max_length=11, null=True, blank=True, verbose_name="Teléfono")

    direccion = models.TextField(null=False, blank=False, verbose_name="Dirección")

    ciudad = models.ForeignKey("Ciudad", on_delete=models.SET_NULL, null=True, blank=True, verbose_name="Ciudad")

    pais = models.CharField(max_length=3, choices=PaisesChoices.choices, default=PaisesChoices.SPAIN,
                            verbose_name="País", null=False, blank=False, help_text="(Obligatorio)")

    edad = models.PositiveIntegerField(default=18, choices=[(i, i) for i in range(18, 66)], verbose_name="Edad",
                                       null=False, blank=False, help_text="(Obligatorio)")

    class Meta:
        db_table = 'information_personal'
        verbose_name = '3. Dato'
        verbose_name_plural = '3. Datos'
        ordering = ['id']

    def __str__(self):
        return f"{self.telefono} ({self.pais})"
