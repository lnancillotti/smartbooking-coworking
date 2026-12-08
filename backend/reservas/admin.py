from django.contrib import admin
from .models import Sala, Reserva


@admin.register(Sala)
class SalaAdmin(admin.ModelAdmin):
    list_display = ("id", "nombre", "capacidad", "activa")


@admin.register(Reserva)
class ReservaAdmin(admin.ModelAdmin):
    list_display = ("id", "sala", "usuario", "fecha", "hora_inicio", "hora_fin", "estado")
    list_filter = ("estado", "fecha", "sala")