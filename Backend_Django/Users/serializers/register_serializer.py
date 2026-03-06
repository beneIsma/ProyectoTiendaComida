from django.conf import settings
from rest_framework import serializers

from Users.models import PaisesChoices, CustomUser, Ciudad, InfoPersonal, Roles


class RegisterSerializer(serializers.ModelSerializer):
    nombre = serializers.CharField(required=True, allow_blank=False, allow_null=False, max_length=50)
    apellidos = serializers.CharField(required=True, allow_blank=False, allow_null=False, max_length=50)
    email = serializers.EmailField(required=True, allow_blank=False, allow_null=False, max_length=100)
    password1 = serializers.CharField(required=True, allow_blank=False, allow_null=False, min_length=6)
    password2 = serializers.CharField(required=True, allow_blank=False, allow_null=False, min_length=6)

    direccion = serializers.CharField(required=True, allow_blank=False, allow_null=False)
    telefono = serializers.CharField(max_length=11)
    edad = serializers.IntegerField(required=True, min_value=0, max_value=100)
    ciudad = serializers.SlugField(required=True, allow_blank=False, allow_null=False, max_length=30)
    pais = serializers.ChoiceField(
        choices=PaisesChoices.choices,
        default=PaisesChoices.SPAIN,
        error_messages={"pais_invalido": "El país elegido no es válido"}
    )

    class Meta:
        model = CustomUser
        fields = (
            "email", "nombre",
            "apellidos", "password1",
            "password2", "direccion",
            "telefono", "edad", "ciudad", "pais")

    # validate -> Este metodo es la validación global
    # validate_email, validate_nombre, validate_pais, validate_edad, ... -> Validar de forma individual y personalizada

    def validate_email(self, email):
        if "@" not in email:
            raise serializers.ValidationError("El email no es válido")
        if any(ext in email for ext in settings.EXTENSIONES_BLACKLIST):
            raise serializers.ValidationError(
                "Extensiones no permitidas: [" + ", ".join(settings.EXTENSIONES_BLACKLIST) + "]")

        if CustomUser.objects.filter(email=email).exists():
            raise serializers.ValidationError("El correo ya existe. Intente con otro.")

        return email

    def validate_password1(self, password):
        if not any(n.isdigit() for n in password):
            raise serializers.ValidationError("La contraseña debe de tener al menos un dígito")
        return password

    def validate_telefono(self, telefono):
        try:
            t = int(telefono)
            return telefono
        except:
            raise serializers.ValidationError("El número no es válido")

    def validate_ciudad(self, ciudad):
        check = Ciudad.objects.filter(slug=ciudad).exists()
        if not check:
            raise serializers.ValidationError("La ciudad no existe.")
        return ciudad

    def validate_edad(self, edad):
        if edad < 18:
            raise serializers.ValidationError("Debes de ser mayor de edad para registrarte")
        return edad

    """
        attrs = {
            "email": "",
            "nombre": "",
            ...
        }
    """

    def validate(self, attrs):
        if attrs["password1"] != attrs["password2"]:
            raise serializers.ValidationError("Las contraseñas no coinciden")

        return attrs

    def create(self, validated_data):
        password = validated_data.pop("password1")
        validated_data.pop("password2")

        ciudadObj = Ciudad.objects.filter(slug=validated_data["ciudad"]).first()

        if not ciudadObj:
            raise serializers.ValidationError("La ciudad no existe")

        role_por_defecto = Roles.objects.filter(default=True).first()
        if not role_por_defecto:
            raise serializers.ValidationError("Error desconocido. No se pudo asignar el rol.")

        personal_info = InfoPersonal.objects.create(
            telefono=validated_data["telefono"],
            direccion=validated_data["direccion"],
            ciudad=ciudadObj,
            pais=validated_data["pais"],
            edad=validated_data["edad"],
        )

        user = CustomUser.objects.create(
            email=validated_data["email"],
            nombre=validated_data["nombre"],
            apellidos=validated_data["apellidos"],
            personal_info=personal_info,
            role=role_por_defecto,
        )
        user.set_password(password)
        user.save()

        return user
