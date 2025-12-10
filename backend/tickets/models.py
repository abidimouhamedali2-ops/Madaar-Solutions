"""
Ticket models for Madaar Solutions Ticketing System.
"""

from django.db import models
from django.conf import settings


class Ticket(models.Model):
    """
    Ticket model representing a support ticket.
    """
    
    class Category(models.TextChoices):
        TECHNICAL = 'technical', 'Technical'
        FINANCIAL = 'financial', 'Financial'
        PRODUCT = 'product', 'Product'
    
    class Status(models.TextChoices):
        NEW = 'new', 'New'
        UNDER_REVIEW = 'under_review', 'Under Review'
        RESOLVED = 'resolved', 'Resolved'
    
    class Priority(models.TextChoices):
        LOW = 'low', 'Low'
        MEDIUM = 'medium', 'Medium'
        HIGH = 'high', 'High'
        URGENT = 'urgent', 'Urgent'
    
    title = models.CharField(
        max_length=255,
        help_text="Brief title describing the issue"
    )
    
    description = models.TextField(
        help_text="Detailed description of the issue"
    )
    
    category = models.CharField(
        max_length=20,
        choices=Category.choices,
        default=Category.TECHNICAL,
        help_text="Category of the ticket"
    )
    
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.NEW,
        help_text="Current status of the ticket"
    )
    
    priority = models.CharField(
        max_length=10,
        choices=Priority.choices,
        default=Priority.MEDIUM,
        help_text="Priority level of the ticket"
    )
    
    attachment = models.FileField(
        upload_to='ticket_attachments/',
        blank=True,
        null=True,
        help_text="Optional file attachment"
    )
    
    attachment_name = models.CharField(
        max_length=255,
        blank=True,
        null=True,
        help_text="Original filename of the attachment"
    )
    
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='tickets',
        help_text="User who created the ticket"
    )
    
    assigned_to = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        related_name='assigned_tickets',
        blank=True,
        null=True,
        help_text="Admin assigned to handle the ticket"
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    resolved_at = models.DateTimeField(blank=True, null=True)
    
    class Meta:
        db_table = 'tickets'
        verbose_name = 'Ticket'
        verbose_name_plural = 'Tickets'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"#{self.id} - {self.title}"
    
    def save(self, *args, **kwargs):
        # Set resolved_at when status changes to resolved
        if self.status == self.Status.RESOLVED and not self.resolved_at:
            from django.utils import timezone
            self.resolved_at = timezone.now()
        elif self.status != self.Status.RESOLVED:
            self.resolved_at = None
        super().save(*args, **kwargs)


class TicketStatusHistory(models.Model):
    """
    Model to track ticket status changes.
    """
    
    ticket = models.ForeignKey(
        Ticket,
        on_delete=models.CASCADE,
        related_name='status_history'
    )
    
    old_status = models.CharField(
        max_length=20,
        blank=True,
        null=True
    )
    
    new_status = models.CharField(
        max_length=20,
        choices=Ticket.Status.choices
    )
    
    changed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='status_changes'
    )
    
    notes = models.TextField(
        blank=True,
        null=True,
        help_text="Optional notes about the status change"
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'ticket_status_history'
        verbose_name = 'Ticket Status History'
        verbose_name_plural = 'Ticket Status Histories'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"Ticket #{self.ticket.id}: {self.old_status} -> {self.new_status}"


class TicketComment(models.Model):
    """
    Model for comments on tickets.
    """
    
    ticket = models.ForeignKey(
        Ticket,
        on_delete=models.CASCADE,
        related_name='comments'
    )
    
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='ticket_comments'
    )
    
    content = models.TextField(
        help_text="Comment content"
    )
    
    is_internal = models.BooleanField(
        default=False,
        help_text="Internal comments are only visible to admins"
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'ticket_comments'
        verbose_name = 'Ticket Comment'
        verbose_name_plural = 'Ticket Comments'
        ordering = ['created_at']
    
    def __str__(self):
        return f"Comment on Ticket #{self.ticket.id} by {self.author}"
