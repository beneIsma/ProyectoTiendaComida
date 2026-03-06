from django.contrib import admin

from Products.models import ImageProduct


class ImagenAdmin(admin.ModelAdmin):
    list_display = ('product__nombre', 'image', 'creado', 'actualizado')
    readonly_fields = ('creado', 'actualizado')


admin.site.register(ImageProduct, ImagenAdmin)
