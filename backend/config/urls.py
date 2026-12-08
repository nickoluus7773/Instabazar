from django.contrib import admin
import os
from django.views.static import serve
from django.urls import path, include, re_path
from django.conf import settings
from django.conf.urls.static import static
from rest_framework_simplejwt.views import (
    TokenRefreshView,
)
from users.custom_auth import CustomTokenObtainPairView

urlpatterns = [
    path("admin/", admin.site.urls),

    # JWT Authentication (supports username or email, case-insensitive)
    path("api/login/", CustomTokenObtainPairView.as_view()),
    path("api/token/refresh/", TokenRefreshView.as_view()),

    # User APIs
    path("api/", include("users.urls")),

    # Vendor APIs
    path("api/vendor/", include("vendor.urls")),
    path("api/vendors/", include("vendor.public_urls")),

    # Product APIs
    path("api/", include("products.urls")),

    # Reviews
    path("api/", include("reviews.urls")),
    path("subscriptions/", include("subscriptions.urls")),
    path("api/broadcasts/", include("broadcasts.urls")),

]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
elif os.getenv("SERVE_MEDIA", "true").lower() == "true":
    urlpatterns += [re_path(r"^media/(?P<path>.*)$", serve, {"document_root": settings.MEDIA_ROOT})]
