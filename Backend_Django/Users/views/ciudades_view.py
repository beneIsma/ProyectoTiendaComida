from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from Users.models import Ciudad


class CiudadView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
       todas_ciudades = Ciudad.objects.all().order_by("nombre")

       # data1 = []
       # for c in todas_ciudades:
       #     data1.append({"nombre": c.nombre, "slug": c.slug})

       data = [{"nombre": c.nombre, "slug": c.slug} for c in todas_ciudades]
       return Response(
           {"data": data, "success": True},
           status=status.HTTP_200_OK
       )