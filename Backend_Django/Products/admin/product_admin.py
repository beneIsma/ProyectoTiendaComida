from django.contrib import admin

from Products.models import Product


class ProductAdmin(admin.ModelAdmin):
    list_display = ('nombre', 'precio', 'categoria__nombre', 'is_active', 'creado', 'actualizado')
    readonly_fields = ('slug', 'creado', 'actualizado')
    list_editable = ('is_active',)


admin.site.register(Product, ProductAdmin)
