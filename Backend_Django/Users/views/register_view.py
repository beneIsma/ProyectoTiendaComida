from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from Users.serializers import RegisterSerializer


class RegisterView(APIView):
    permission_classes = [AllowAny]
    #nombre

    # GET/POST/PUT/PATCH/DELETE
    def post(self, request):
        # Nombre, Apellido, correo, contraseña, repetir contraseña
        # dirección, edad, teléfono, ciudad, pais
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            try:
                serializer.save()
                return Response({"success": True}, status=status.HTTP_201_CREATED)
            except BaseException as e:
                return Response({"success": False}, status=status.HTTP_400_BAD_REQUEST)
        else:
            # {K => [V, V, V, V], K => [V], ....}
            # errores = [V, V, V]
            errores = []
            for clave, error in serializer.errors.items():
                # errores.append(", ".join(error))
                for err in error:
                    errores.append(str(err))

            return Response({"erroresBackend": errores}, status=status.HTTP_400_BAD_REQUEST)

