/**
 * Settings Page Component - Admin only
 * Allows admins to configure system settings
 */

import { useState } from 'react';
import toast from 'react-hot-toast';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Switch } from '../components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import {
    Settings,
    Bell,
    Ticket,
    Shield,
    Globe,
    Save,
    Loader2,
    AlertTriangle,
    Trash2,
    Database
} from 'lucide-react';

const SettingsPage = () => {
    const [settings, setSettings] = useState({
        // General Settings
        siteName: 'Madaar Solutions',
        supportEmail: 'support@madaar.com',
        timezone: 'Africa/Tunis',
        language: 'en',

        // Notification Settings
        emailNotifications: true,
        ticketAssignmentNotify: true,
        ticketStatusNotify: true,
        dailyDigest: false,

        // Ticket Settings
        autoAssign: false,
        defaultPriority: 'medium',
        allowAttachments: true,
        maxAttachmentSize: 10,

        // Security Settings
        sessionTimeout: 60,
        requireStrongPassword: true,
        maxLoginAttempts: 5,
    });

    const [activeTab, setActiveTab] = useState('general');
    const [saving, setSaving] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSwitchChange = (name, checked) => {
        setSettings(prev => ({
            ...prev,
            [name]: checked
        }));
    };

    const handleSave = async () => {
        setSaving(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSaving(false);
        toast.success('Settings saved successfully!');
    };

    const tabs = [
        { id: 'general', label: 'General', icon: Globe },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'tickets', label: 'Tickets', icon: Ticket },
        { id: 'security', label: 'Security', icon: Shield },
    ];

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
                    <p className="text-muted-foreground">Configure your ticketing system</p>
                </div>
                <Button onClick={handleSave} disabled={saving}>
                    {saving ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save className="mr-2 h-4 w-4" />
                            Save Changes
                        </>
                    )}
                </Button>
            </div>

            {/* Settings Content */}
            <div className="flex flex-col md:flex-row gap-8">
                {/* Tabs Navigation */}
                <aside className="w-full md:w-64 space-y-2">
                    {tabs.map(tab => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`
                                    w-full flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-md transition-colors
                                    ${activeTab === tab.id
                                        ? 'bg-primary text-primary-foreground'
                                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'}
                                `}
                            >
                                <Icon className="h-4 w-4" />
                                {tab.label}
                            </button>
                        );
                    })}
                </aside>

                {/* Tab Content */}
                <div className="flex-1 space-y-6">
                    {/* General Settings */}
                    {activeTab === 'general' && (
                        <Card>
                            <CardHeader>
                                <CardTitle>General Settings</CardTitle>
                                <CardDescription>Basic configuration for your help desk</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="siteName">Site Name</Label>
                                    <Input
                                        id="siteName"
                                        name="siteName"
                                        value={settings.siteName}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="supportEmail">Support Email</Label>
                                    <Input
                                        type="email"
                                        id="supportEmail"
                                        name="supportEmail"
                                        value={settings.supportEmail}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="timezone">Timezone</Label>
                                    <select
                                        id="timezone"
                                        name="timezone"
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                        value={settings.timezone}
                                        onChange={handleChange}
                                    >
                                        <option value="Africa/Tunis">Africa/Tunis (GMT+1)</option>
                                        <option value="Europe/Paris">Europe/Paris (GMT+1)</option>
                                        <option value="America/New_York">America/New York (GMT-5)</option>
                                        <option value="Asia/Dubai">Asia/Dubai (GMT+4)</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="language">Language</Label>
                                    <select
                                        id="language"
                                        name="language"
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                        value={settings.language}
                                        onChange={handleChange}
                                    >
                                        <option value="en">English</option>
                                        <option value="fr">Français</option>
                                        <option value="ar">العربية</option>
                                    </select>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Notification Settings */}
                    {activeTab === 'notifications' && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Notification Settings</CardTitle>
                                <CardDescription>Manage how and when you receive alerts</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center justify-between space-x-2">
                                    <Label htmlFor="emailNotifications" className="flex flex-col space-y-1">
                                        <span>Email Notifications</span>
                                        <span className="font-normal text-xs text-muted-foreground">Receive email notifications for important events</span>
                                    </Label>
                                    <Switch
                                        id="emailNotifications"
                                        checked={settings.emailNotifications}
                                        onCheckedChange={(c) => handleSwitchChange('emailNotifications', c)}
                                    />
                                </div>
                                <div className="flex items-center justify-between space-x-2">
                                    <Label htmlFor="ticketAssignmentNotify" className="flex flex-col space-y-1">
                                        <span>Ticket Assignment</span>
                                        <span className="font-normal text-xs text-muted-foreground">Notify when a ticket is assigned to you</span>
                                    </Label>
                                    <Switch
                                        id="ticketAssignmentNotify"
                                        checked={settings.ticketAssignmentNotify}
                                        onCheckedChange={(c) => handleSwitchChange('ticketAssignmentNotify', c)}
                                    />
                                </div>
                                <div className="flex items-center justify-between space-x-2">
                                    <Label htmlFor="ticketStatusNotify" className="flex flex-col space-y-1">
                                        <span>Status Updates</span>
                                        <span className="font-normal text-xs text-muted-foreground">Notify when ticket status changes</span>
                                    </Label>
                                    <Switch
                                        id="ticketStatusNotify"
                                        checked={settings.ticketStatusNotify}
                                        onCheckedChange={(c) => handleSwitchChange('ticketStatusNotify', c)}
                                    />
                                </div>
                                <div className="flex items-center justify-between space-x-2">
                                    <Label htmlFor="dailyDigest" className="flex flex-col space-y-1">
                                        <span>Daily Digest</span>
                                        <span className="font-normal text-xs text-muted-foreground">Receive a daily summary of all activities</span>
                                    </Label>
                                    <Switch
                                        id="dailyDigest"
                                        checked={settings.dailyDigest}
                                        onCheckedChange={(c) => handleSwitchChange('dailyDigest', c)}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Ticket Settings */}
                    {activeTab === 'tickets' && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Ticket Settings</CardTitle>
                                <CardDescription>Configure ticket handling rules</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center justify-between space-x-2">
                                    <Label htmlFor="autoAssign" className="flex flex-col space-y-1">
                                        <span>Auto-Assign Tickets</span>
                                        <span className="font-normal text-xs text-muted-foreground">Automatically assign new tickets to available agents</span>
                                    </Label>
                                    <Switch
                                        id="autoAssign"
                                        checked={settings.autoAssign}
                                        onCheckedChange={(c) => handleSwitchChange('autoAssign', c)}
                                    />
                                </div>
                                <div className="flex items-center justify-between space-x-2">
                                    <Label htmlFor="allowAttachments" className="flex flex-col space-y-1">
                                        <span>Allow Attachments</span>
                                        <span className="font-normal text-xs text-muted-foreground">Allow users to upload files with tickets</span>
                                    </Label>
                                    <Switch
                                        id="allowAttachments"
                                        checked={settings.allowAttachments}
                                        onCheckedChange={(c) => handleSwitchChange('allowAttachments', c)}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="defaultPriority">Default Priority</Label>
                                        <select
                                            id="defaultPriority"
                                            name="defaultPriority"
                                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                            value={settings.defaultPriority}
                                            onChange={handleChange}
                                        >
                                            <option value="low">Low</option>
                                            <option value="medium">Medium</option>
                                            <option value="high">High</option>
                                            <option value="urgent">Urgent</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="maxAttachmentSize">Max Attachment Size (MB)</Label>
                                        <Input
                                            type="number"
                                            id="maxAttachmentSize"
                                            name="maxAttachmentSize"
                                            value={settings.maxAttachmentSize}
                                            onChange={handleChange}
                                            min="1"
                                            max="50"
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Security Settings */}
                    {activeTab === 'security' && (
                        <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Security Settings</CardTitle>
                                    <CardDescription>System security and access control</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="flex items-center justify-between space-x-2">
                                        <Label htmlFor="requireStrongPassword" className="flex flex-col space-y-1">
                                            <span>Require Strong Password</span>
                                            <span className="font-normal text-xs text-muted-foreground">Enforce password complexity requirements</span>
                                        </Label>
                                        <Switch
                                            id="requireStrongPassword"
                                            checked={settings.requireStrongPassword}
                                            onCheckedChange={(c) => handleSwitchChange('requireStrongPassword', c)}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                                            <Input
                                                type="number"
                                                id="sessionTimeout"
                                                name="sessionTimeout"
                                                value={settings.sessionTimeout}
                                                onChange={handleChange}
                                                min="15"
                                                max="480"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                                            <Input
                                                type="number"
                                                id="maxLoginAttempts"
                                                name="maxLoginAttempts"
                                                value={settings.maxLoginAttempts}
                                                onChange={handleChange}
                                                min="3"
                                                max="10"
                                            />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-destructive/50">
                                <CardHeader>
                                    <CardTitle className="text-destructive flex items-center gap-2">
                                        <AlertTriangle className="h-5 w-5" />
                                        Danger Zone
                                    </CardTitle>
                                    <CardDescription>These actions are irreversible. Please proceed with caution.</CardDescription>
                                </CardHeader>
                                <CardContent className="flex flex-col sm:flex-row gap-4">
                                    <Button variant="outline" className="text-destructive hover:bg-destructive/10 border-destructive/50">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Clear All Logs
                                    </Button>
                                    <Button variant="outline" className="text-destructive hover:bg-destructive/10 border-destructive/50">
                                        <Database className="mr-2 h-4 w-4" />
                                        Reset Database
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
