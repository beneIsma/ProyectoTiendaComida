from rest_framework import serializers

from Products.models import Category


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["nombre", "slug"]