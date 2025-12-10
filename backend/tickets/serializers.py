"""
Serializers for Tickets app.
"""

from rest_framework import serializers
from django.contrib.auth import get_user_model

from .models import Ticket, TicketStatusHistory, TicketComment

User = get_user_model()


class UserMinimalSerializer(serializers.ModelSerializer):
    """
    Minimal user serializer for nested representations.
    """
    full_name = serializers.CharField(read_only=True)
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'full_name', 'avatar', 'role']


class TicketStatusHistorySerializer(serializers.ModelSerializer):
    """
    Serializer for ticket status history.
    """
    changed_by = UserMinimalSerializer(read_only=True)
    old_status_display = serializers.SerializerMethodField()
    new_status_display = serializers.SerializerMethodField()
    
    class Meta:
        model = TicketStatusHistory
        fields = [
            'id', 'old_status', 'old_status_display', 'new_status',
            'new_status_display', 'changed_by', 'notes', 'created_at'
        ]
    
    def get_old_status_display(self, obj):
        if obj.old_status:
            return dict(Ticket.Status.choices).get(obj.old_status, obj.old_status)
        return None
    
    def get_new_status_display(self, obj):
        return dict(Ticket.Status.choices).get(obj.new_status, obj.new_status)


class TicketCommentSerializer(serializers.ModelSerializer):
    """
    Serializer for ticket comments.
    """
    author = UserMinimalSerializer(read_only=True)
    
    class Meta:
        model = TicketComment
        fields = ['id', 'content', 'author', 'is_internal', 'created_at', 'updated_at']
        read_only_fields = ['id', 'author', 'created_at', 'updated_at']


class TicketListSerializer(serializers.ModelSerializer):
    """
    Serializer for ticket list view.
    """
    created_by = UserMinimalSerializer(read_only=True)
    assigned_to = UserMinimalSerializer(read_only=True)
    category_display = serializers.CharField(source='get_category_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    priority_display = serializers.CharField(source='get_priority_display', read_only=True)
    has_attachment = serializers.SerializerMethodField()
    
    class Meta:
        model = Ticket
        fields = [
            'id', 'title', 'category', 'category_display', 'status',
            'status_display', 'priority', 'priority_display', 'created_by',
            'assigned_to', 'has_attachment', 'created_at', 'updated_at'
        ]
    
    def get_has_attachment(self, obj):
        return bool(obj.attachment)


class TicketDetailSerializer(serializers.ModelSerializer):
    """
    Serializer for ticket detail view with full information.
    """
    created_by = UserMinimalSerializer(read_only=True)
    assigned_to = UserMinimalSerializer(read_only=True)
    category_display = serializers.CharField(source='get_category_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    priority_display = serializers.CharField(source='get_priority_display', read_only=True)
    status_history = TicketStatusHistorySerializer(many=True, read_only=True)
    comments = serializers.SerializerMethodField()
    attachment_url = serializers.SerializerMethodField()
    
    class Meta:
        model = Ticket
        fields = [
            'id', 'title', 'description', 'category', 'category_display',
            'status', 'status_display', 'priority', 'priority_display',
            'attachment', 'attachment_url', 'attachment_name', 'created_by',
            'assigned_to', 'created_at', 'updated_at', 'resolved_at',
            'status_history', 'comments'
        ]
    
    def get_comments(self, obj):
        user = self.context.get('request').user
        if user.is_admin:
            comments = obj.comments.all()
        else:
            comments = obj.comments.filter(is_internal=False)
        return TicketCommentSerializer(comments, many=True).data
    
    def get_attachment_url(self, obj):
        if obj.attachment:
            return obj.attachment.url
        return None


class TicketCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating a new ticket.
    """
    
    class Meta:
        model = Ticket
        fields = ['id', 'title', 'description', 'category', 'priority', 'attachment']
        read_only_fields = ['id']
    
    def validate_attachment(self, value):
        if value:
            # Check file size (max 10MB)
            if value.size > 10 * 1024 * 1024:
                raise serializers.ValidationError("File size must be under 10MB.")
            
            # Check file extension
            allowed_extensions = ['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png', '.gif', '.txt', '.xlsx', '.xls']
            import os
            ext = os.path.splitext(value.name)[1].lower()
            if ext not in allowed_extensions:
                raise serializers.ValidationError(
                    f"File type not allowed. Allowed types: {', '.join(allowed_extensions)}"
                )
        return value
    
    def create(self, validated_data):
        # Store original filename before creating ticket
        attachment = validated_data.get('attachment')
        if attachment:
            validated_data['attachment_name'] = attachment.name
        
        # Set the created_by to the current user
        validated_data['created_by'] = self.context['request'].user
        ticket = super().create(validated_data)
        
        # Create initial status history
        TicketStatusHistory.objects.create(
            ticket=ticket,
            new_status=ticket.status,
            changed_by=ticket.created_by,
            notes="Ticket created"
        )
        
        return ticket


class TicketUpdateSerializer(serializers.ModelSerializer):
    """
    Serializer for updating a ticket (admin only).
    """
    notes = serializers.CharField(write_only=True, required=False, allow_blank=True)
    
    class Meta:
        model = Ticket
        fields = ['status', 'priority', 'assigned_to', 'notes']
    
    def update(self, instance, validated_data):
        notes = validated_data.pop('notes', '')
        old_status = instance.status
        
        # Update the ticket
        ticket = super().update(instance, validated_data)
        
        # Create status history if status changed
        if 'status' in validated_data and old_status != validated_data['status']:
            TicketStatusHistory.objects.create(
                ticket=ticket,
                old_status=old_status,
                new_status=validated_data['status'],
                changed_by=self.context['request'].user,
                notes=notes
            )
        
        return ticket


class TicketStatusUpdateSerializer(serializers.Serializer):
    """
    Serializer for updating only ticket status.
    """
    status = serializers.ChoiceField(choices=Ticket.Status.choices)
    notes = serializers.CharField(required=False, allow_blank=True)
