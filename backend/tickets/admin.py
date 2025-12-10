"""
Admin configuration for Tickets app.
"""

from django.contrib import admin
from .models import Ticket, TicketStatusHistory, TicketComment


class TicketStatusHistoryInline(admin.TabularInline):
    """
    Inline admin for ticket status history.
    """
    model = TicketStatusHistory
    extra = 0
    readonly_fields = ['old_status', 'new_status', 'changed_by', 'notes', 'created_at']
    can_delete = False


class TicketCommentInline(admin.TabularInline):
    """
    Inline admin for ticket comments.
    """
    model = TicketComment
    extra = 0
    readonly_fields = ['author', 'created_at', 'updated_at']


@admin.register(Ticket)
class TicketAdmin(admin.ModelAdmin):
    """
    Admin configuration for Ticket model.
    """
    list_display = [
        'id', 'title', 'category', 'status', 'priority',
        'created_by', 'assigned_to', 'created_at'
    ]
    list_filter = ['category', 'status', 'priority', 'created_at']
    search_fields = ['title', 'description', 'created_by__username', 'created_by__email']
    ordering = ['-created_at']
    readonly_fields = ['created_at', 'updated_at', 'resolved_at']
    
    inlines = [TicketStatusHistoryInline, TicketCommentInline]
    
    fieldsets = (
        ('Ticket Information', {
            'fields': ('title', 'description', 'category', 'status', 'priority')
        }),
        ('Attachment', {
            'fields': ('attachment', 'attachment_name'),
            'classes': ('collapse',),
        }),
        ('Assignment', {
            'fields': ('created_by', 'assigned_to')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at', 'resolved_at'),
            'classes': ('collapse',),
        }),
    )


@admin.register(TicketStatusHistory)
class TicketStatusHistoryAdmin(admin.ModelAdmin):
    """
    Admin configuration for TicketStatusHistory model.
    """
    list_display = ['ticket', 'old_status', 'new_status', 'changed_by', 'created_at']
    list_filter = ['new_status', 'created_at']
    search_fields = ['ticket__title', 'changed_by__username']
    ordering = ['-created_at']
    readonly_fields = ['ticket', 'old_status', 'new_status', 'changed_by', 'notes', 'created_at']


@admin.register(TicketComment)
class TicketCommentAdmin(admin.ModelAdmin):
    """
    Admin configuration for TicketComment model.
    """
    list_display = ['ticket', 'author', 'is_internal', 'created_at']
    list_filter = ['is_internal', 'created_at']
    search_fields = ['ticket__title', 'author__username', 'content']
    ordering = ['-created_at']
