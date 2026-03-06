import secrets

from django.db import models


# roles_djangoadmindsfhlksdnghlksdnfhklsd
class Roles(models.Model):
    nombre = models.CharField(max_length=30, unique=True, null=False, blank=False)
    slug = models.SlugField(max_length=50, unique=True, null=False, blank=False)
    is_active = models.BooleanField(default=True, verbose_name="¿Está activo?")
    default = models.BooleanField(default=False, verbose_name="¿Rol por defecto?")

    class Meta:
        db_table = 'roles'
        ordering = ['nombre', 'is_active']
        verbose_name = '2. Role'
        verbose_name_plural = '2. Roles'

    # Este métdo es llamado al guardar y al actualizar
    def save(self, *args, **kwargs):
        if not self.slug:
            # Entonces creamos un slug unico
            prov = secrets.token_hex(16)
            # SELECT id FROM Roles WHERE slug=prov
            while Roles.objects.filter(slug=prov).exists():
                prov = secrets.token_hex(16)
            self.slug = prov

        role_con_valor_por_defecto = Roles.objects.filter(default=True).first()

        if role_con_valor_por_defecto and self.default and role_con_valor_por_defecto.id != self.id:
            self.default = False

        super().save(*args, **kwargs)

    # Solo se llama al borrar un valor
    def delete(self, *args, **kwargs):
        pass

    def __str__(self):
        return f"[ROL: {self.nombre}]"
