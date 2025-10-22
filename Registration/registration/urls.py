from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from app1.views import (
    signup_api,
    send_otp,
    verify_otp,
    MyTokenObtainPairView,
    protected_view,
    StockHoldingViewSet
)
from rest_framework_simplejwt.views import TokenRefreshView

# Router for your ViewSet
router = DefaultRouter()
router.register(r'holdings', StockHoldingViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/signup/', signup_api, name='signup_api'),
    path('api/send-otp/', send_otp, name='send_otp'),
    path('api/verify-otp/', verify_otp, name='verify_otp'),
    path('api/token/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/protected/', protected_view, name='protected'),
    path('', include(router.urls)),
]
