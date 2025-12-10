"""
Views for Tickets app.
"""

from rest_framework import generics, status, permissions, filters
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from django.db.models import Q

from .models import Ticket, TicketComment, TicketStatusHistory
from .serializers import (
    TicketListSerializer,
    TicketDetailSerializer,
    TicketCreateSerializer,
    TicketUpdateSerializer,
    TicketStatusUpdateSerializer,
    TicketCommentSerializer,
)
from accounts.permissions import IsAdminUser, IsOwnerOrAdmin


class TicketListCreateView(generics.ListCreateAPIView):
    """
    View for listing and creating tickets.
    GET: List tickets (filtered by role - admins see all, users see only theirs)
    POST: Create a new ticket
    """
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ['created_at', 'updated_at', 'priority', 'status']
    ordering = ['-created_at']
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return TicketCreateSerializer
        return TicketListSerializer
    
    def get_queryset(self):
        user = self.request.user
        
        # Base queryset - admins see all, users see only their own
        if user.role == 'admin' or user.is_superuser:
            queryset = Ticket.objects.all()
        else:
            queryset = Ticket.objects.filter(created_by=user)
        
        # Apply filters from query params
        category = self.request.query_params.get('category')
        if category:
            queryset = queryset.filter(category=category)
        
        status_filter = self.request.query_params.get('status')
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        priority = self.request.query_params.get('priority')
        if priority:
            queryset = queryset.filter(priority=priority)
        
        # Search by title and description
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search) |
                Q(created_by__username__icontains=search) |
                Q(created_by__first_name__icontains=search) |
                Q(created_by__last_name__icontains=search)
            )
        
        # Filter by assigned user (admin only)
        if user.role == 'admin' or user.is_superuser:
            assigned_to = self.request.query_params.get('assigned_to')
            if assigned_to:
                if assigned_to == 'unassigned':
                    queryset = queryset.filter(assigned_to__isnull=True)
                else:
                    queryset = queryset.filter(assigned_to_id=assigned_to)
        
        return queryset.select_related('created_by', 'assigned_to')


class TicketDetailView(generics.RetrieveAPIView):
    """
    View for retrieving ticket details.
    """
    serializer_class = TicketDetailSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrAdmin]
    lookup_field = 'pk'
    
    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin' or user.is_superuser:
            return Ticket.objects.all().select_related('created_by', 'assigned_to')
        return Ticket.objects.filter(created_by=user).select_related('created_by', 'assigned_to')


class TicketUpdateView(generics.UpdateAPIView):
    """
    View for updating ticket (admin only).
    """
    queryset = Ticket.objects.all()
    serializer_class = TicketUpdateSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdminUser]
    lookup_field = 'pk'


class TicketStatusUpdateView(APIView):
    """
    View for updating only ticket status (admin only).
    PATCH /api/tickets/:id/status
    """
    permission_classes = [permissions.IsAuthenticated, IsAdminUser]
    
    def patch(self, request, pk):
        try:
            ticket = Ticket.objects.get(pk=pk)
        except Ticket.DoesNotExist:
            return Response(
                {"error": "Ticket not found."},
                status=status.HTTP_404_NOT_FOUND
            )
        
        serializer = TicketStatusUpdateSerializer(data=request.data)
        if serializer.is_valid():
            old_status = ticket.status
            new_status = serializer.validated_data['status']
            notes = serializer.validated_data.get('notes', '')
            
            # Update status
            ticket.status = new_status
            ticket.save()
            
            # Create status history
            TicketStatusHistory.objects.create(
                ticket=ticket,
                old_status=old_status,
                new_status=new_status,
                changed_by=request.user,
                notes=notes
            )
            
            return Response({
                "message": "Status updated successfully.",
                "ticket": TicketDetailSerializer(ticket, context={'request': request}).data
            })
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class TicketCommentListCreateView(generics.ListCreateAPIView):
    """
    View for listing and creating ticket comments.
    """
    serializer_class = TicketCommentSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        ticket_id = self.kwargs['pk']
        user = self.request.user
        
        queryset = TicketComment.objects.filter(ticket_id=ticket_id)
        
        # Non-admin users can't see internal comments
        if user.role != 'admin':
            queryset = queryset.filter(is_internal=False)
        
        return queryset.select_related('author')
    
    def perform_create(self, serializer):
        ticket_id = self.kwargs['pk']
        
        # Check if user has access to this ticket
        user = self.request.user
        try:
            ticket = Ticket.objects.get(pk=ticket_id)
            if user.role != 'admin' and ticket.created_by != user:
                from rest_framework.exceptions import PermissionDenied
                raise PermissionDenied("You don't have permission to comment on this ticket.")
        except Ticket.DoesNotExist:
            from rest_framework.exceptions import NotFound
            raise NotFound("Ticket not found.")
        
        # Only admins can create internal comments
        is_internal = self.request.data.get('is_internal', False)
        if is_internal and user.role != 'admin':
            is_internal = False
        
        serializer.save(author=user, ticket=ticket, is_internal=is_internal)


class TicketDeleteView(generics.DestroyAPIView):
    """
    View for deleting tickets (admin only).
    """
    queryset = Ticket.objects.all()
    permission_classes = [permissions.IsAuthenticated, IsAdminUser]
    lookup_field = 'pk'
    
    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        self.perform_destroy(instance)
        return Response(
            {"message": "Ticket deleted successfully."},
            status=status.HTTP_200_OK
        )
