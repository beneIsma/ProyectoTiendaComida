from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from Products.models import Category
from Products.serializers import CategorySerializer


class CategoryView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        categorias = Category.objects.all().order_by("nombre")
        data1 = CategorySerializer(categorias, many=True).data

        data = [{"nombre": c.nombre, "slug": c.slug} for c in categorias]

        return Response({"data": data1}, status=status.HTTP_200_OK)
