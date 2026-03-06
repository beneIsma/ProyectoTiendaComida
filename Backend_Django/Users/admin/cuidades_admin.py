from django.contrib import admin

from Users.models import Ciudad


@admin.register(Ciudad)
class CiudadesAdmin(admin.ModelAdmin):
    list_display = (
       "ident_fn", "nombre", "slug"
    )
    search_fields = ("nombre",)
    ordering = ("-nombre",)
    readonly_fields = ("slug",)
    list_per_page = 25

    list_editable = ("nombre",)

    @admin.display(description="Identificador")
    def ident_fn(self, obj):
        return f"[{obj.nombre}]"


