"""
Management command to seed the database with initial data.
"""

from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from tickets.models import Ticket, TicketStatusHistory

User = get_user_model()


class Command(BaseCommand):
    help = 'Seed the database with initial data for testing'

    def handle(self, *args, **options):
        self.stdout.write('Seeding database...')
        
        # Create admin user
        admin, created = User.objects.get_or_create(
            username='admin',
            defaults={
                'email': 'admin@madaar.com',
                'first_name': 'Admin',
                'last_name': 'User',
                'role': 'admin',
                'department': 'IT',
                'is_staff': True,
                'is_superuser': True,
            }
        )
        if created:
            admin.set_password('admin123')
            admin.save()
            self.stdout.write(self.style.SUCCESS(f'Created admin user: admin / admin123'))
        else:
            self.stdout.write(f'Admin user already exists')
        
        # Create regular users
        users_data = [
            {
                'username': 'john.doe',
                'email': 'john.doe@madaar.com',
                'first_name': 'John',
                'last_name': 'Doe',
                'department': 'Marketing',
            },
            {
                'username': 'jane.smith',
                'email': 'jane.smith@madaar.com',
                'first_name': 'Jane',
                'last_name': 'Smith',
                'department': 'Finance',
            },
            {
                'username': 'bob.wilson',
                'email': 'bob.wilson@madaar.com',
                'first_name': 'Bob',
                'last_name': 'Wilson',
                'department': 'Engineering',
            },
        ]
        
        for user_data in users_data:
            user, created = User.objects.get_or_create(
                username=user_data['username'],
                defaults=user_data
            )
            if created:
                user.set_password('password123')
                user.save()
                self.stdout.write(self.style.SUCCESS(f'Created user: {user.username} / password123'))
        
        # Create sample tickets
        john = User.objects.get(username='john.doe')
        jane = User.objects.get(username='jane.smith')
        bob = User.objects.get(username='bob.wilson')
        
        tickets_data = [
            {
                'title': 'Cannot access email',
                'description': 'I am unable to access my corporate email since this morning. The error says "Authentication failed".',
                'category': 'technical',
                'status': 'new',
                'priority': 'high',
                'created_by': john,
            },
            {
                'title': 'Request for software license',
                'description': 'I need a license for Adobe Creative Suite for the marketing campaign.',
                'category': 'product',
                'status': 'under_review',
                'priority': 'medium',
                'created_by': john,
                'assigned_to': admin,
            },
            {
                'title': 'Expense reimbursement delay',
                'description': 'My expense reimbursement from last month has not been processed yet. Reference ID: EXP-2024-1234',
                'category': 'financial',
                'status': 'new',
                'priority': 'medium',
                'created_by': jane,
            },
            {
                'title': 'VPN connection issues',
                'description': 'VPN keeps disconnecting every 10 minutes. This is affecting my remote work productivity.',
                'category': 'technical',
                'status': 'resolved',
                'priority': 'high',
                'created_by': bob,
                'assigned_to': admin,
            },
            {
                'title': 'New laptop request',
                'description': 'My current laptop is 5 years old and running very slow. Requesting a new laptop for better performance.',
                'category': 'product',
                'status': 'new',
                'priority': 'low',
                'created_by': bob,
            },
            {
                'title': 'Invoice discrepancy',
                'description': 'There is a discrepancy in the latest invoice #INV-2024-5678. The amount charged is different from the quote.',
                'category': 'financial',
                'status': 'under_review',
                'priority': 'urgent',
                'created_by': jane,
                'assigned_to': admin,
            },
        ]
        
        for ticket_data in tickets_data:
            ticket, created = Ticket.objects.get_or_create(
                title=ticket_data['title'],
                defaults=ticket_data
            )
            if created:
                # Create initial status history
                TicketStatusHistory.objects.create(
                    ticket=ticket,
                    new_status=ticket.status,
                    changed_by=ticket.created_by,
                    notes='Ticket created'
                )
                self.stdout.write(self.style.SUCCESS(f'Created ticket: {ticket.title}'))
        
        self.stdout.write(self.style.SUCCESS('Database seeding completed!'))
