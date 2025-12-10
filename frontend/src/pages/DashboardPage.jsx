import { useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { motion } from 'framer-motion';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import {
    Ticket,
    CheckCircle2,
    Clock,
    AlertCircle,
    Users,
    TrendingUp,
    Activity
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await authAPI.getDashboardStats();
                setStats(data);
            } catch (error) {
                console.error('Error fetching stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    // Prepare chart data
    const ticketStatusData = [
        { name: 'New', value: stats?.tickets?.new || 0, color: '#3b82f6' },
        { name: 'In Progress', value: stats?.tickets?.under_review || 0, color: '#f59e0b' },
        { name: 'Resolved', value: stats?.tickets?.resolved || 0, color: '#10b981' },
    ];

    const categoryData = [
        { name: 'Technical', value: stats?.categories?.technical || 0, color: '#6366f1' },
        { name: 'Financial', value: stats?.categories?.financial || 0, color: '#8b5cf6' },
        { name: 'Product', value: stats?.categories?.product || 0, color: '#ec4899' },
    ];

    const StatCard = ({ title, value, icon: Icon, description, colorClass }) => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        {title}
                    </CardTitle>
                    <Icon className={`h-4 w-4 text-muted-foreground ${colorClass}`} />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{value}</div>
                    <p className="text-xs text-muted-foreground">
                        {description}
                    </p>
                </CardContent>
            </Card>
        </motion.div>
    );

    return (
        <div className="space-y-8 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                    <p className="text-muted-foreground">
                        Overview of your ticketing system performance
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button asChild>
                        <Link to="/create-ticket">
                            <Ticket className="mr-2 h-4 w-4" />
                            New Ticket
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Total Tickets"
                    value={stats?.tickets?.total || 0}
                    icon={Ticket}
                    description="All time tickets"
                    colorClass="text-primary"
                />
                <StatCard
                    title="Pending"
                    value={stats?.tickets?.new || 0}
                    icon={AlertCircle}
                    description="Requires attention"
                    colorClass="text-yellow-500"
                />
                <StatCard
                    title="In Progress"
                    value={stats?.tickets?.under_review || 0}
                    icon={Clock}
                    description="Being worked on"
                    colorClass="text-blue-500"
                />
                <StatCard
                    title="Resolved"
                    value={stats?.tickets?.resolved || 0}
                    icon={CheckCircle2}
                    description="Successfully closed"
                    colorClass="text-green-500"
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                {/* Main Chart */}
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Ticket Status Distribution</CardTitle>
                        <CardDescription>
                            Current status of all tickets in the system
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div style={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={ticketStatusData}>
                                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                    <XAxis
                                        dataKey="name"
                                        stroke="#888888"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <YAxis
                                        stroke="#888888"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(value) => `${value}`}
                                    />
                                    <Tooltip
                                        cursor={{ fill: 'transparent' }}
                                        contentStyle={{
                                            backgroundColor: 'hsl(var(--card))',
                                            borderColor: 'hsl(var(--border))',
                                            borderRadius: 'var(--radius)'
                                        }}
                                    />
                                    <Bar
                                        dataKey="value"
                                        radius={[4, 4, 0, 0]}
                                        className="fill-primary"
                                    >
                                        {ticketStatusData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Secondary Chart / Recent Activity */}
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Categories</CardTitle>
                        <CardDescription>
                            Tickets by department category
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div style={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'hsl(var(--card))',
                                            borderColor: 'hsl(var(--border))',
                                            borderRadius: 'var(--radius)'
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="flex justify-center gap-4 mt-4">
                                {categoryData.map((entry, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                                        <span className="text-sm text-muted-foreground">{entry.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Tickets List */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>
                        Latest tickets submitted to the system
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-8">
                        {stats?.recent_tickets?.map((ticket, index) => (
                            <div key={ticket.id} className="flex items-center">
                                <div className="space-y-1">
                                    <p className="text-sm font-medium leading-none">
                                        {ticket.title}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        by <span className="font-medium text-foreground">{ticket.created_by?.full_name || ticket.created_by?.username}</span> • {ticket.category} • {ticket.priority} priority
                                    </p>
                                </div>
                                <div className="ml-auto font-medium">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                                        ${ticket.status === 'resolved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                                            ticket.status === 'new' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' :
                                                'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'}`}>
                                        {ticket.status.replace('_', ' ')}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {(!stats?.recent_tickets || stats.recent_tickets.length === 0) && (
                            <div className="text-center text-muted-foreground py-4">
                                No recent activity found
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default DashboardPage;
