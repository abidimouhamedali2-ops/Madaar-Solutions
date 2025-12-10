import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';
import { cn } from '../lib/utils';
import {
    LayoutDashboard,
    Ticket,
    PlusCircle,
    Users,
    Settings,
    LogOut,
    Menu
} from 'lucide-react';
import { Button } from './ui/button';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const navItems = [
        {
            title: 'Dashboard',
            path: '/dashboard',
            icon: LayoutDashboard,
            roles: ['admin', 'user']
        },
        {
            title: 'My Tickets',
            path: '/tickets',
            icon: Ticket,
            roles: ['admin', 'user']
        },
        {
            title: 'Create Ticket',
            path: '/create-ticket',
            icon: PlusCircle,
            roles: ['user']
        },
        {
            title: 'Users',
            path: '/users',
            icon: Users,
            roles: ['admin']
        },
        {
            title: 'Settings',
            path: '/settings',
            icon: Settings,
            roles: ['admin', 'user']
        }
    ];

    const filteredNavItems = navItems.filter(item =>
        item.roles.includes(user?.role || 'user')
    );

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={cn(
                    "fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden",
                    isOpen ? "block" : "hidden"
                )}
                onClick={toggleSidebar}
            />

            {/* Sidebar Container */}
            <aside className={cn(
                "fixed top-0 left-0 z-50 h-screen w-64 bg-card border-r transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="h-full flex flex-col">
                    {/* Logo Area */}
                    <div className="h-16 flex items-center px-6 border-b">
                        <Logo />
                    </div>

                    {/* Navigation */}
                    <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                        {filteredNavItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => window.innerWidth < 1024 && toggleSidebar()}
                            >
                                <Button
                                    variant={isActive(item.path) ? "secondary" : "ghost"}
                                    className={cn(
                                        "w-full justify-start gap-3 mb-1",
                                        isActive(item.path) && "bg-secondary/10 text-secondary hover:bg-secondary/20"
                                    )}
                                >
                                    <item.icon className="h-4 w-4" />
                                    {item.title}
                                </Button>
                            </Link>
                        ))}
                    </div>

                    {/* User Profile & Logout */}
                    <div className="p-4 border-t bg-muted/50">
                        <div className="flex items-center gap-3 mb-4 px-2">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                                {user?.username?.[0]?.toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">
                                    {user?.full_name || user?.username}
                                </p>
                                <p className="text-xs text-muted-foreground truncate capitalize">
                                    {user?.role}
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="outline"
                            className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive hover:border-destructive/50"
                            onClick={logout}
                        >
                            <LogOut className="h-4 w-4" />
                            Sign Out
                        </Button>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
