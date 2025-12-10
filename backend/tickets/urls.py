"""
URL configuration for Tickets app.
"""

from django.urls import path
from . import views

urlpatterns = [
    # Ticket CRUD endpoints
    path('', views.TicketListCreateView.as_view(), name='ticket_list_create'),
    path('<int:pk>/', views.TicketDetailView.as_view(), name='ticket_detail'),
    path('<int:pk>/update/', views.TicketUpdateView.as_view(), name='ticket_update'),
    path('<int:pk>/status/', views.TicketStatusUpdateView.as_view(), name='ticket_status_update'),
    path('<int:pk>/delete/', views.TicketDeleteView.as_view(), name='ticket_delete'),
    
    # Ticket comments
    path('<int:pk>/comments/', views.TicketCommentListCreateView.as_view(), name='ticket_comments'),
]
