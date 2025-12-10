"""
Views for Accounts app.
"""

from rest_framework import generics, status, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model

from .serializers import (
    CustomTokenObtainPairSerializer,
    UserSerializer,
    UserCreateSerializer,
    UserUpdateSerializer,
    ChangePasswordSerializer,
)
from .permissions import IsAdminUser

User = get_user_model()


class CustomTokenObtainPairView(TokenObtainPairView):
    """
    Custom login view that returns user info along with tokens.
    """
    serializer_class = CustomTokenObtainPairSerializer


class LogoutView(APIView):
    """
    Logout view that blacklists the refresh token.
    """
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        try:
            refresh_token = request.data.get("refresh")
            if refresh_token:
                token = RefreshToken(refresh_token)
                token.blacklist()
            return Response(
                {"message": "Successfully logged out."},
                status=status.HTTP_200_OK
            )
        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )


class UserProfileView(generics.RetrieveUpdateAPIView):
    """
    View for retrieving and updating the authenticated user's profile.
    """
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return UserUpdateSerializer
        return UserSerializer

    def get_object(self):
        return self.request.user


class ChangePasswordView(APIView):
    """
    View for changing user password.
    """
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data)
        if serializer.is_valid():
            user = request.user
            if not user.check_password(serializer.validated_data['old_password']):
                return Response(
                    {"old_password": "Old password is incorrect."},
                    status=status.HTTP_400_BAD_REQUEST
                )
            user.set_password(serializer.validated_data['new_password'])
            user.save()
            return Response(
                {"message": "Password changed successfully."},
                status=status.HTTP_200_OK
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UserListView(generics.ListAPIView):
    """
    View for listing all users (admin only).
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdminUser]


class UserCreateView(generics.CreateAPIView):
    """
    View for creating new users (admin only).
    """
    queryset = User.objects.all()
    serializer_class = UserCreateSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdminUser]


class UserDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    View for retrieving, updating, and deleting users (admin only).
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdminUser]
    lookup_field = 'pk'


class DashboardStatsView(APIView):
    """
    View for getting dashboard statistics (admin only).
    """
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        from tickets.models import Ticket
        
        user = request.user
        # Base queryset depends on role
        if user.role == 'admin' or user.is_superuser:
            queryset = Ticket.objects.all()
        else:
            queryset = Ticket.objects.filter(created_by=user)
        
        total_tickets = queryset.count()
        new_tickets = queryset.filter(status='new').count()
        under_review = queryset.filter(status='under_review').count()
        resolved_tickets = queryset.filter(status='resolved').count()
        
        # User stats (only for admins)
        total_users = 0
        total_admins = 0
        if user.role == 'admin' or user.is_superuser:
            total_users = User.objects.filter(role='user').count()
            total_admins = User.objects.filter(role='admin').count()
        
        # Get tickets by category
        technical_tickets = queryset.filter(category='technical').count()
        financial_tickets = queryset.filter(category='financial').count()
        product_tickets = queryset.filter(category='product').count()
        
        # Recent tickets
        recent_tickets = queryset.order_by('-created_at')[:5]
        from tickets.serializers import TicketListSerializer
        recent_tickets_data = TicketListSerializer(recent_tickets, many=True).data
        
        return Response({
            'tickets': {
                'total': total_tickets,
                'new': new_tickets,
                'under_review': under_review,
                'resolved': resolved_tickets,
            },
            'categories': {
                'technical': technical_tickets,
                'financial': financial_tickets,
                'product': product_tickets,
            },
            'users': {
                'total_users': total_users,
                'total_admins': total_admins,
            },
            'recent_tickets': recent_tickets_data,
        })
