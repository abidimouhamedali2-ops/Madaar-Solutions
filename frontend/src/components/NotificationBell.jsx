/**
 * Notification Bell Component
 * Shows notifications dropdown in header
 */

import { useState } from 'react';
import {
    Bell,
    Ticket,
    MessageSquare,
    CheckCircle2,
    UserPlus,
    Check
} from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';

const NotificationBell = () => {
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            type: 'ticket',
            title: 'New ticket assigned',
            message: 'Ticket #8 has been assigned to you',
            time: '2 minutes ago',
            read: false,
        },
        {
            id: 2,
            type: 'comment',
            title: 'New comment',
            message: 'John Doe commented on Ticket #5',
            time: '15 minutes ago',
            read: false,
        },
        {
            id: 3,
            type: 'status',
            title: 'Status updated',
            message: 'Ticket #3 was marked as resolved',
            time: '1 hour ago',
            read: true,
        },
        {
            id: 4,
            type: 'user',
            title: 'New user registered',
            message: 'Sarah Johnson joined the system',
            time: '2 hours ago',
            read: true,
        },
    ]);

    const unreadCount = notifications.filter(n => !n.read).length;

    const handleMarkAsRead = (id) => {
        setNotifications(prev =>
            prev.map(n => n.id === id ? { ...n, read: true } : n)
        );
    };

    const handleMarkAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const getIcon = (type) => {
        switch (type) {
            case 'ticket': return Ticket;
            case 'comment': return MessageSquare;
            case 'status': return CheckCircle2;
            case 'user': return UserPlus;
            default: return Bell;
        }
    };

    const getIconColor = (type) => {
        switch (type) {
            case 'ticket': return 'text-blue-500 bg-blue-500/10';
            case 'comment': return 'text-orange-500 bg-orange-500/10';
            case 'status': return 'text-green-500 bg-green-500/10';
            case 'user': return 'text-purple-500 bg-purple-500/10';
            default: return 'text-gray-500 bg-gray-500/10';
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                        <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full bg-destructive ring-2 ring-background" />
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
                <div className="flex items-center justify-between px-4 py-2">
                    <span className="font-semibold">Notifications</span>
                    {unreadCount > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-xs h-auto py-1 px-2"
                            onClick={handleMarkAllAsRead}
                        >
                            Mark all read
                        </Button>
                    )}
                </div>
                <DropdownMenuSeparator />
                <ScrollArea className="h-[300px]">
                    {notifications.length > 0 ? (
                        <div className="py-2">
                            {notifications.map(notification => {
                                const Icon = getIcon(notification.type);
                                return (
                                    <DropdownMenuItem
                                        key={notification.id}
                                        className={`
                                            flex items-start gap-3 px-4 py-3 cursor-pointer
                                            ${!notification.read ? 'bg-muted/50' : ''}
                                        `}
                                        onClick={() => handleMarkAsRead(notification.id)}
                                    >
                                        <div className={`p-2 rounded-full ${getIconColor(notification.type)}`}>
                                            <Icon className="h-4 w-4" />
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            <p className="text-sm font-medium leading-none">
                                                {notification.title}
                                            </p>
                                            <p className="text-xs text-muted-foreground line-clamp-2">
                                                {notification.message}
                                            </p>
                                            <p className="text-[10px] text-muted-foreground">
                                                {notification.time}
                                            </p>
                                        </div>
                                        {!notification.read && (
                                            <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                                        )}
                                    </DropdownMenuItem>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                            <Bell className="h-8 w-8 mb-2 opacity-20" />
                            <p className="text-sm">No notifications</p>
                        </div>
                    )}
                </ScrollArea>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default NotificationBell;
