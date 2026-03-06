from django.contrib import admin

from Products.models import Category


class CategoryAdmin(admin.ModelAdmin):
    list_display = ('nombre', 'slug', 'creado', 'modificado')
    readonly_fields = ('slug', 'creado', 'modificado')


admin.site.register(Category, CategoryAdmin)
