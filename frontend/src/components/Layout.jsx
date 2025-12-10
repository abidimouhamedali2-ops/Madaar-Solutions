import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { Menu } from 'lucide-react';
import { Button } from './ui/button';

const Layout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();

    // Close sidebar on route change (mobile)
    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

    return (
        <div className="min-h-screen bg-background flex">
            <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

            <div className="flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out w-full">
                {/* Mobile Header Trigger */}
                <div className="lg:hidden p-4 border-b flex items-center justify-between bg-card">
                    <Button variant="ghost" size="icon" onClick={toggleSidebar}>
                        <Menu className="h-6 w-6" />
                    </Button>
                    <span className="font-semibold">Madaar Solutions</span>
                    <div className="w-10" /> {/* Spacer for balance */}
                </div>

                {/* Header */}
                <Header />

                {/* Main Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-muted/10 p-4 lg:p-8">
                    <div className="max-w-7xl mx-auto w-full">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
