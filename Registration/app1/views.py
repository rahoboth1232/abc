from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth.models import User
from rest_framework import status
from django.contrib.auth import authenticate
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import viewsets
from .models import StockHolding
from .serializers import StockHoldingSerializer,MyTokenObtainPairSerializer

class StockHoldingViewSet(viewsets.ModelViewSet):
    queryset= StockHolding.objects.all()
    serializer_class= StockHoldingSerializer

@api_view(['POST'])
def signup_api(request):
    username = request.data.get('username')  
    email = request.data.get('email')
    password = request.data.get('password')

    if not username or not email or not password:
        return Response({"error": "All fields are required"}, status=status.HTTP_400_BAD_REQUEST)

    if User.objects.filter(username=username).exists():
        return Response({"error": "Username already exists"}, status=status.HTTP_400_BAD_REQUEST)

    user = User.objects.create_user(username=username, email=email, password=password)
    user.save()

    return Response({"success": "User created successfully"}, status=status.HTTP_201_CREATED)




@api_view(['POST'])
def send_otp(request):
    email = request.data.get('email')
    username = request.data.get('username')
    password = request.data.get('password')

    if User.objects.filter(email=email).exists():
        return Response({'error': 'Email already registered'}, status=status.HTTP_400_BAD_REQUEST)

    otp = random.randint(100000, 999999)
    otp_storage[email] = {'otp': str(otp), 'username': username, 'password': password}

    send_mail(
        subject='Your OTP Verification Code',
        message=f'Your OTP is {otp}',
        from_email=settings.EMAIL_HOST_USER,
        recipient_list=[email],
        fail_silently=False,
    )

    return Response({'message': 'OTP sent successfully'}, status=status.HTTP_200_OK)


@api_view(['POST'])
def verify_otp(request):
    email = request.data.get('email')
    otp = request.data.get('otp')

    if email not in otp_storage:
        return Response({'error': 'No OTP found for this email'}, status=status.HTTP_400_BAD_REQUEST)

    if otp_storage[email]['otp'] == otp:
        user_data = otp_storage.pop(email)
        user = User.objects.create_user(
            username=user_data['username'],
            email=email,
            password=user_data['password']
        )
        user.save()
        return Response({'message': 'Signup successful'}, status=status.HTTP_201_CREATED)
    else:
        return Response({'error': 'Invalid OTP'}, status=status.HTTP_400_BAD_REQUEST)

        
class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def protected_view(request):
    return Response({"message": f"Hello, {request.user.username}! This is a protected view."})