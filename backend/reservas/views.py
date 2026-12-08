from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from usuarios.permissions import EsAdmin
from .models import Reserva, Sala
from .serializers import ReservaSerializer, SalaSerializer


class SalaViewSet(viewsets.ModelViewSet):
    queryset = Sala.objects.all().order_by("id")
    serializer_class = SalaSerializer

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [AllowAny()]
        return [IsAuthenticated(), EsAdmin()]


class ReservaViewSet(viewsets.ModelViewSet):
    serializer_class = ReservaSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        qs = Reserva.objects.select_related("usuario", "sala").all()
        fecha = self.request.query_params.get("fecha")
        sala_id = self.request.query_params.get("sala")

        if fecha:
            qs = qs.filter(fecha=fecha)
        if sala_id:
            qs = qs.filter(sala_id=sala_id)

        if user.rol == "ADMIN" or user.is_superuser:
            return qs
        return qs.filter(usuario=user)

    def perform_create(self, serializer):
        user = self.request.user
        if (user.rol == "ADMIN" or user.is_superuser) and "usuario" in serializer.validated_data:
            serializer.save()
        else:
            serializer.save(usuario=user)

    @action(detail=False, methods=["get"], permission_classes=[AllowAny])
    def ocupadas(self, request):
        """Devuelve franjas horarias ocupadas (sin datos sensibles de terceros) para bloquear horarios en el frontend."""
        fecha = request.query_params.get("fecha")
        sala_id = request.query_params.get("sala")
        qs = Reserva.objects.filter(estado=Reserva.Estado.CONFIRMADA)
        if fecha:
            qs = qs.filter(fecha=fecha)
        if sala_id:
            qs = qs.filter(sala_id=sala_id)

        data = qs.values("id", "sala_id", "fecha", "hora_inicio", "hora_fin")
        return Response(list(data))

    @action(detail=True, methods=["patch", "post"])
    def cancelar(self, request, pk=None):
        reserva = self.get_object()
        reserva.estado = Reserva.Estado.CANCELADA
        reserva.save(update_fields=["estado"])
        return Response(ReservaSerializer(reserva).data, status=status.HTTP_200_OK)