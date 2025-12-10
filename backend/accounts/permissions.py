"""
Custom permissions for the Accounts app.
"""

from rest_framework import permissions


class IsAdminUser(permissions.BasePermission):
    """
    Custom permission to allow only admin users.
    """

    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and (request.user.role == 'admin' or request.user.is_superuser)


class IsOwnerOrAdmin(permissions.BasePermission):
    """
    Custom permission to allow owners of an object or admin users.
    """

    def has_object_permission(self, request, view, obj):
        # Admin users have full access
        if request.user.role == 'admin':
            return True
        
        # Check if the object has a 'created_by' field
        if hasattr(obj, 'created_by'):
            return obj.created_by == request.user
        
        # Check if the object is the user itself
        return obj == request.user
