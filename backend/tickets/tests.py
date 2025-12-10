"""
Tests for Tickets app.
"""

from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APITestCase
from rest_framework import status
from django.contrib.auth import get_user_model

from .models import Ticket, TicketStatusHistory, TicketComment

User = get_user_model()


class TicketModelTests(TestCase):
    """Tests for the Ticket model."""
    
    def setUp(self):
        """Set up test user."""
        self.user = User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='testpass123'
        )
    
    def test_create_ticket(self):
        """Test creating a ticket is successful."""
        ticket = Ticket.objects.create(
            title='Test Ticket',
            description='Test description',
            category='technical',
            created_by=self.user
        )
        
        self.assertEqual(ticket.title, 'Test Ticket')
        self.assertEqual(ticket.status, 'new')
        self.assertEqual(ticket.priority, 'medium')
        self.assertEqual(ticket.created_by, self.user)
    
    def test_ticket_string_representation(self):
        """Test ticket string representation."""
        ticket = Ticket.objects.create(
            title='String Test',
            description='Testing string',
            created_by=self.user
        )
        
        self.assertIn(ticket.title, str(ticket))
    
    def test_resolved_at_set_when_resolved(self):
        """Test resolved_at is set when status changes to resolved."""
        ticket = Ticket.objects.create(
            title='Resolve Test',
            description='Testing resolution',
            created_by=self.user
        )
        
        self.assertIsNone(ticket.resolved_at)
        
        ticket.status = 'resolved'
        ticket.save()
        
        self.assertIsNotNone(ticket.resolved_at)


class TicketAPITests(APITestCase):
    """Tests for ticket API endpoints."""
    
    def setUp(self):
        """Set up test users and tokens."""
        self.user = User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='testpass123'
        )
        self.admin = User.objects.create_user(
            username='adminuser',
            email='admin@example.com',
            password='adminpass123',
            role='admin'
        )
        self.other_user = User.objects.create_user(
            username='otheruser',
            email='other@example.com',
            password='otherpass123'
        )
    
    def get_token(self, username, password):
        """Helper to get auth token."""
        url = reverse('token_obtain_pair')
        response = self.client.post(url, {'username': username, 'password': password})
        return response.data['access']
    
    def test_create_ticket(self):
        """Test creating a ticket via API."""
        token = self.get_token('testuser', 'testpass123')
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        
        url = reverse('ticket_list_create')
        data = {
            'title': 'API Test Ticket',
            'description': 'Created via API',
            'category': 'technical',
            'priority': 'high'
        }
        
        response = self.client.post(url, data)
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Ticket.objects.count(), 1)
        self.assertEqual(Ticket.objects.first().created_by, self.user)
    
    def test_list_tickets_user_sees_only_own(self):
        """Test that regular users only see their own tickets."""
        # Create tickets for different users
        Ticket.objects.create(
            title='User Ticket',
            description='User ticket',
            created_by=self.user
        )
        Ticket.objects.create(
            title='Other User Ticket',
            description='Other user ticket',
            created_by=self.other_user
        )
        
        token = self.get_token('testuser', 'testpass123')
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        
        url = reverse('ticket_list_create')
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data['results']), 1)
        self.assertEqual(response.data['results'][0]['title'], 'User Ticket')
    
    def test_list_tickets_admin_sees_all(self):
        """Test that admin users see all tickets."""
        Ticket.objects.create(
            title='User Ticket',
            description='User ticket',
            created_by=self.user
        )
        Ticket.objects.create(
            title='Other User Ticket',
            description='Other user ticket',
            created_by=self.other_user
        )
        
        token = self.get_token('adminuser', 'adminpass123')
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        
        url = reverse('ticket_list_create')
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data['results']), 2)
    
    def test_filter_tickets_by_category(self):
        """Test filtering tickets by category."""
        Ticket.objects.create(
            title='Technical',
            description='Technical ticket',
            category='technical',
            created_by=self.user
        )
        Ticket.objects.create(
            title='Financial',
            description='Financial ticket',
            category='financial',
            created_by=self.user
        )
        
        token = self.get_token('testuser', 'testpass123')
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        
        url = reverse('ticket_list_create') + '?category=technical'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data['results']), 1)
        self.assertEqual(response.data['results'][0]['category'], 'technical')
    
    def test_search_tickets(self):
        """Test searching tickets by title."""
        Ticket.objects.create(
            title='Login Issue',
            description='Cannot login',
            created_by=self.user
        )
        Ticket.objects.create(
            title='Payment Problem',
            description='Payment failed',
            created_by=self.user
        )
        
        token = self.get_token('testuser', 'testpass123')
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        
        url = reverse('ticket_list_create') + '?search=Login'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data['results']), 1)
        self.assertIn('Login', response.data['results'][0]['title'])
    
    def test_update_ticket_status_admin_only(self):
        """Test only admin can update ticket status."""
        ticket = Ticket.objects.create(
            title='Status Test',
            description='Testing status update',
            created_by=self.user
        )
        
        # Regular user cannot update status
        token = self.get_token('testuser', 'testpass123')
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        
        url = reverse('ticket_status_update', kwargs={'pk': ticket.id})
        response = self.client.patch(url, {'status': 'under_review'})
        
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        
        # Admin can update status
        token = self.get_token('adminuser', 'adminpass123')
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        
        response = self.client.patch(url, {'status': 'under_review'})
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        ticket.refresh_from_db()
        self.assertEqual(ticket.status, 'under_review')
    
    def test_status_history_created_on_update(self):
        """Test status history is created when status is updated."""
        ticket = Ticket.objects.create(
            title='History Test',
            description='Testing history',
            created_by=self.user
        )
        
        token = self.get_token('adminuser', 'adminpass123')
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        
        url = reverse('ticket_status_update', kwargs={'pk': ticket.id})
        self.client.patch(url, {'status': 'resolved', 'notes': 'Fixed the issue'})
        
        history = TicketStatusHistory.objects.filter(ticket=ticket, new_status='resolved')
        self.assertEqual(history.count(), 1)
        self.assertEqual(history.first().notes, 'Fixed the issue')
