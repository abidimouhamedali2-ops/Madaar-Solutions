/**
 * Utility functions for the Ticketing System
 */

// Format date to readable string
export const formatDate = (dateString, options = {}) => {
    if (!dateString) return '-';

    const date = new Date(dateString);
    const defaultOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        ...options,
    };

    return date.toLocaleDateString('en-US', defaultOptions);
};

// Format relative time (e.g., "2 hours ago")
export const formatRelativeTime = (dateString) => {
    if (!dateString) return '-';

    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) {
        return 'Just now';
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
        return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
        return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 30) {
        return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    }

    const diffInMonths = Math.floor(diffInDays / 30);
    if (diffInMonths < 12) {
        return `${diffInMonths} month${diffInMonths > 1 ? 's' : ''} ago`;
    }

    const diffInYears = Math.floor(diffInMonths / 12);
    return `${diffInYears} year${diffInYears > 1 ? 's' : ''} ago`;
};

// Get status badge class
export const getStatusClass = (status) => {
    switch (status) {
        case 'new':
            return 'badge-info';
        case 'under_review':
            return 'badge-warning';
        case 'resolved':
            return 'badge-success';
        default:
            return 'badge-gray';
    }
};

// Get status display text
export const getStatusText = (status) => {
    switch (status) {
        case 'new':
            return 'New';
        case 'under_review':
            return 'Under Review';
        case 'resolved':
            return 'Resolved';
        default:
            return status;
    }
};

// Get priority badge class
export const getPriorityClass = (priority) => {
    switch (priority) {
        case 'low':
            return 'badge-gray';
        case 'medium':
            return 'badge-warning';
        case 'high':
            return 'badge-danger';
        case 'urgent':
            return 'badge-danger';
        default:
            return 'badge-gray';
    }
};

// Get priority display text
export const getPriorityText = (priority) => {
    switch (priority) {
        case 'low':
            return 'Low';
        case 'medium':
            return 'Medium';
        case 'high':
            return 'High';
        case 'urgent':
            return 'Urgent';
        default:
            return priority;
    }
};

// Get category badge class
export const getCategoryClass = (category) => {
    switch (category) {
        case 'technical':
            return 'badge-primary';
        case 'financial':
            return 'badge-success';
        case 'product':
            return 'badge-info';
        default:
            return 'badge-gray';
    }
};

// Get category display text
export const getCategoryText = (category) => {
    switch (category) {
        case 'technical':
            return 'Technical';
        case 'financial':
            return 'Financial';
        case 'product':
            return 'Product';
        default:
            return category;
    }
};

// Get category icon
export const getCategoryIcon = (category) => {
    switch (category) {
        case 'technical':
            return 'fa-laptop-code';
        case 'financial':
            return 'fa-dollar-sign';
        case 'product':
            return 'fa-box';
        default:
            return 'fa-ticket';
    }
};

// Format file size
export const formatFileSize = (bytes) => {
    if (!bytes) return '0 B';

    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));

    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
};

// Get file icon based on extension
export const getFileIcon = (filename) => {
    if (!filename) return 'fa-file';

    const ext = filename.split('.').pop()?.toLowerCase();

    switch (ext) {
        case 'pdf':
            return 'fa-file-pdf';
        case 'doc':
        case 'docx':
            return 'fa-file-word';
        case 'xls':
        case 'xlsx':
            return 'fa-file-excel';
        case 'jpg':
        case 'jpeg':
        case 'png':
        case 'gif':
            return 'fa-file-image';
        case 'txt':
            return 'fa-file-alt';
        default:
            return 'fa-file';
    }
};

// Check if file is an image
export const isImageFile = (filename) => {
    if (!filename) return false;
    const ext = filename.split('.').pop()?.toLowerCase();
    return ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext);
};

// Get user initials for avatar
export const getUserInitials = (user) => {
    if (!user) return '?';

    if (user.first_name && user.last_name) {
        return `${user.first_name[0]}${user.last_name[0]}`.toUpperCase();
    }

    if (user.full_name) {
        const parts = user.full_name.split(' ');
        if (parts.length >= 2) {
            return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
        }
        return user.full_name[0].toUpperCase();
    }

    return user.username?.[0]?.toUpperCase() || '?';
};

// Truncate text with ellipsis
export const truncateText = (text, maxLength = 100) => {
    if (!text || text.length <= maxLength) return text;
    return `${text.substring(0, maxLength)}...`;
};

// Debounce function
export const debounce = (func, wait = 300) => {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
};

// Validate email
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Generate random color for avatars
export const getAvatarColor = (name) => {
    const colors = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
        'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    ];

    let hash = 0;
    for (let i = 0; i < name?.length || 0; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }

    return colors[Math.abs(hash) % colors.length];
};
