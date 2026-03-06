from django.contrib import admin

from Users.models import InfoPersonal, CustomUser


class InfoAdmin(admin.ModelAdmin):
    list_display = ('user', 'telefono', 'direccion', 'ciudad', 'pais', 'edad')
    search_fields = ("telefono",)
    list_filter = ("ciudad", "pais")

    list_per_page = 25

    fieldsets = (
        ("Información personal", {
            "classes": ("wide",),
            "fields": ("telefono", "direccion", "ciudad", "pais", "edad")
        }),
    )

    @admin.display(description="Usuario")
    def user(self, obj):
        return CustomUser.objects.get(personal_info=obj).email



admin.site.register(InfoPersonal, InfoAdmin)
