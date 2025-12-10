/**
 * Header Component
 * Top navigation bar with search, notifications, and user menu
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NotificationBell from './NotificationBell';
import { Search } from 'lucide-react';
import { Input } from './ui/input';

const Header = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/tickets?search=${encodeURIComponent(searchQuery)}`);
            setSearchQuery('');
        }
    };

    return (
        <header className="h-16 border-b bg-card px-6 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center flex-1 max-w-xl">
                <form onSubmit={handleSearch} className="relative w-full max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search tickets..."
                        className="pl-9 bg-muted/50 border-none focus-visible:bg-background transition-colors"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </form>
            </div>

            <div className="flex items-center gap-4">
                <NotificationBell />

                {/* User info is already in sidebar, but we can show a minimal version or just the bell */}
            </div>
        </header>
    );
};

export default Header;
