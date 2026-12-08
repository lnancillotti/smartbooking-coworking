from rest_framework import serializers
from .models import Reserva, Sala


class SalaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Sala
        fields = ["id", "nombre", "capacidad", "descripcion", "activa", "creado_en"]


class ReservaSerializer(serializers.ModelSerializer):
    usuario_username = serializers.ReadOnlyField(source="usuario.username")
    usuario_email = serializers.ReadOnlyField(source="usuario.email")
    sala_nombre = serializers.ReadOnlyField(source="sala.nombre")

    class Meta:
        model = Reserva
        fields = [
            "id",
            "usuario",
            "usuario_username",
            "usuario_email",
            "sala",
            "sala_nombre",
            "fecha",
            "hora_inicio",
            "hora_fin",
            "estado",
            "motivo",
            "creado_en",
        ]
        read_only_fields = ["creado_en"]
        extra_kwargs = {
            "usuario": {"required": False},
        }

    def validate(self, attrs):
        instance = self.instance
        sala = attrs.get("sala", instance.sala if instance else None)
        fecha = attrs.get("fecha", instance.fecha if instance else None)
        hora_inicio = attrs.get("hora_inicio", instance.hora_inicio if instance else None)
        hora_fin = attrs.get("hora_fin", instance.hora_fin if instance else None)
        estado = attrs.get("estado", instance.estado if instance else Reserva.Estado.CONFIRMADA)

        if hora_inicio and hora_fin and hora_fin <= hora_inicio:
            raise serializers.ValidationError(
                {"hora_fin": "La hora de fin debe ser posterior a la hora de inicio."}
            )

        if sala and not sala.activa:
            raise serializers.ValidationError(
                {"sala": "La sala seleccionada no se encuentra activa."}
            )

        if estado == Reserva.Estado.CONFIRMADA and sala and fecha and hora_inicio and hora_fin:
            solapadas = Reserva.objects.filter(
                sala=sala,
                fecha=fecha,
                estado=Reserva.Estado.CONFIRMADA,
                hora_inicio__lt=hora_fin,
                hora_fin__gt=hora_inicio,
            )
            if instance:
                solapadas = solapadas.exclude(pk=instance.pk)

            if solapadas.exists():
                raise serializers.ValidationError(
                    "Ya existe una reserva confirmada en esa sala que se superpone con el horario elegido."
                )

        return attrs