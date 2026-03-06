from rest_framework import serializers

from Products.models import Product, Category, ImageProduct


class AddProductoSerializer(serializers.ModelSerializer):
    nombre = serializers.CharField(required=True)
    precio = serializers.DecimalField(required=True, decimal_places=2, max_digits=10)
    categoria = serializers.CharField(required=True)
    descripcion = serializers.CharField(required=False, allow_null=True, allow_blank=True)
    imagen = serializers.ImageField(write_only=True)

    class Meta:
        model = Product
        fields = ("nombre", "precio", "categoria", "descripcion", "imagen")

    def validate(self, attrs):
        return attrs

    def create(self, validated_data):
        categoria_obj = Category.objects.filter(slug=validated_data["categoria"]).first()
        if not categoria_obj:
            raise serializers.ValidationError("Categoria no existe")

        producto = Product.objects.create(
            nombre=validated_data["nombre"],
            precio=validated_data["precio"],
            categoria=categoria_obj,
            descripcion=validated_data["descripcion"],
        )
        imagen = ImageProduct.objects.create(
            product=producto,
            image=validated_data["imagen"],
        )
        imagen.save()
        return producto
