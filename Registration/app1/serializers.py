from rest_framework import serializers
from .models import StockHolding
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import get_user_model
from django.contrib.auth import authenticate

class StockHoldingSerializer(serializers.ModelSerializer):
    class Meta:
        model= StockHolding
        fields=  '__all__'



User = get_user_model()

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):

    username_field = 'username'

    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['email'] = serializers.EmailField()
      

        self.fields.pop('username')

    def validate(self, attrs):
        email = attrs.get("email")
        password = attrs.get("password")

        if email is None or password is None:
            raise serializers.ValidationError("Email and password required.")

        try:
            user_obj = User.objects.get(email=email)
        except User.DoesNotExist:
            raise serializers.ValidationError("No user with this email.")

        user = authenticate(username=user_obj.username, password=password)
        if user is None:
            raise serializers.ValidationError("Incorrect credentials.")


        return super().validate({'username': user_obj.username, 'password': password})

