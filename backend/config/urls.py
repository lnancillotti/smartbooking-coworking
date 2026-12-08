from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter

from reservas.views import ReservaViewSet, SalaViewSet
from usuarios.views import LoginView, PerfilActualView, RegistroView, UsuarioViewSet

router = DefaultRouter()
router.register(r"usuarios", UsuarioViewSet, basename="usuarios")
router.register(r"salas", SalaViewSet, basename="salas")
router.register(r"reservas", ReservaViewSet, basename="reservas")

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/registro/", RegistroView.as_view(), name="auth-registro"),
    path("api/auth/login/", LoginView.as_view(), name="auth-login"),
    path("api/auth/me/", PerfilActualView.as_view(), name="auth-me"),
    path("api/", include(router.urls)),
]