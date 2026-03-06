from django.conf import settings
from rest_framework import serializers
from rest_framework_simplejwt.tokens import RefreshToken

from Users.models import CustomUser

"""
{email: "camilo@gmail.com", telefono: "", password: "Holamundo1"}

{email: "", telefono: "123456789", password: "Holamundo1"}
"""

class LoginSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(max_length=100, allow_null=True, allow_blank=True, required=False)
    telefono = serializers.CharField(max_length=11, allow_null=True, allow_blank=True, required=False)
    password = serializers.CharField(required=True, allow_blank=False, allow_null=False, min_length=5)

    class Meta:
        model = CustomUser
        fields = ('email', 'password', 'telefono')

    def validate_password(self, password):
        if not any(n.isdigit() for n in password):
            raise serializers.ValidationError("La contraseña es incorrecta.")
        return password

    def validate(self, attrs):
        email = attrs.get('email')
        telefono = attrs.get('telefono')
        password = attrs.get('password')

        if not email and not telefono:
            raise serializers.ValidationError("Error desconocido")

        user = CustomUser.objects.filter(email=email).first() or CustomUser.objects.filter(personal_info__telefono=telefono).first()

        if email:
            if "@" not in email:
                raise serializers.ValidationError("Email o contraseña incorrecta: 1010")
            if "=" in email:
                raise serializers.ValidationError("Email o contraseña incorrecta: 1010")
            if any(ext in email for ext in settings.EXTENSIONES_BLACKLIST):
                raise serializers.ValidationError("Email o contraseña incorrecta: 1011")

            # SELECT * FROM CustomUser where email=email
            if not user:
                raise serializers.ValidationError("El usuario no existe")
            else:
                if not user.check_password(password):
                    raise serializers.ValidationError("La contraseña no coincide")

        elif telefono:
            try:
                t = int(telefono)
                if t < 0:
                    raise serializers.ValidationError("Teléfono incorrecto")
                if not user:
                    raise serializers.ValidationError("El usuario no existe")
                else:
                    if not user.check_password(password):
                        raise serializers.ValidationError("La contraseña no coincide")
            except:
                raise serializers.ValidationError("El teléfono no es válido")

        refresh = RefreshToken.for_user(user) # -> {.....}
        refresh["nombre"] = user.nombre
        refresh["pais"] = user.personal_info.pais

        return {
            "success": True,
            "data": {
                "nombre": user.nombre,
                "email": user.email,
                "role": user.role.nombre,
                "telefono": user.personal_info.telefono if user.personal_info.telefono else "",
                "refreshToken": str(refresh),
                "token": str(refresh.access_token)
            }
        }
