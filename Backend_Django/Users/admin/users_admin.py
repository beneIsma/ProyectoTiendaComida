from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from Users.models import CustomUser, InfoPersonal


class InfoPersonalInline(admin.StackedInline):
    model = InfoPersonal
    can_delete = False
    verbose_name = "Información personal"
    verbose_name_plural = "Datos personales"


class CustomUserAdmin(UserAdmin):
    # inlines = (InfoPersonalInline,)
    # model = CustomUser

    # Esto las columnas en la tabla de mi panel de admin.
    list_display = ('email', 'nombre', 'apellidos', 'is_active', 'role__nombre', 'personal_info', 'last_login')

    # Añade una barra de filtro. Le decimos que valores usaremos para filtrar.
    list_filter = ('is_active', 'is_superuser')

    # Añade una barra de búsqueda. Le decimos que valores usaremos para buscar.
    search_fields = ('email', 'nombre')

    # Añade un campo editable. Le decimos que valores queremos editar.
    list_editable = ('is_active',)

    list_per_page = 25

    ordering = ('-email',)

    fieldsets = (
        ("Inicio de sesión", {'fields': ('email', 'password')}),
        ("Información personal", {'fields': ('nombre', 'apellidos', 'personal_info')}),
        ("Configuración", {'fields': ('is_active', 'is_staff', 'is_superuser', 'role')}),
    )

    add_fieldsets = (
        ("Información personal", {
            'classes': ('wide',),
            'fields': ('nombre', 'apellidos', 'personal_info')}
         ),
        ("Información de iniciar sesión", {
            'classes': ('wide',),
            'fields': ('email', 'password1', 'password2')}
         ),
        ("Configuración", {
            'classes': ('wide',),
            'fields': ('role', 'is_active', 'is_staff', 'is_superuser',)}
         ),
    )


admin.site.register(CustomUser, CustomUserAdmin)
