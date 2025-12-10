import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ticketsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { formatDate } from '../utils/helpers';
import {
    ArrowLeft,
    Send,
    Download,
    Clock,
    CheckCircle2,
    AlertCircle,
    User,
    MessageSquare
} from 'lucide-react';
import toast from 'react-hot-toast';

const TicketDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [ticket, setTicket] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const commentsEndRef = useRef(null);

    useEffect(() => {
        fetchTicketDetails();
    }, [id]);

    useEffect(() => {
        scrollToBottom();
    }, [comments]);

    const fetchTicketDetails = async () => {
        try {
            const [ticketData, commentsData] = await Promise.all([
                ticketsAPI.getTicket(id),
                ticketsAPI.getComments(id)
            ]);
            setTicket(ticketData);
            setComments(Array.isArray(commentsData) ? commentsData : commentsData.results || []);
        } catch (error) {
            console.error('Error fetching ticket details:', error);
            toast.error('Failed to load ticket details');
        } finally {
            setLoading(false);
        }
    };

    const scrollToBottom = () => {
        commentsEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const handleStatusUpdate = async (newStatus) => {
        try {
            await ticketsAPI.updateTicketStatus(id, newStatus);
            setTicket(prev => ({ ...prev, status: newStatus }));
            toast.success(`Status updated to ${newStatus.replace('_', ' ')}`);
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        setSubmitting(true);
        try {
            const comment = await ticketsAPI.addComment(id, newComment);
            setComments(prev => [...prev, comment]);
            setNewComment('');
            toast.success('Comment added');
        } catch (error) {
            toast.error('Failed to add comment');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (!ticket) return null;

    const isAdmin = user?.role === 'admin';

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => navigate('/tickets')}>
                    <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Ticket #{ticket.id}</h1>
                    <p className="text-muted-foreground">
                        Created on {formatDate(ticket.created_at)}
                    </p>
                </div>
                <div className="ml-auto flex gap-2">
                    {isAdmin && (
                        <select
                            value={ticket.status}
                            onChange={(e) => handleStatusUpdate(e.target.value)}
                            className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                            <option value="new">New</option>
                            <option value="under_review">Under Review</option>
                            <option value="resolved">Resolved</option>
                            <option value="closed">Closed</option>
                        </select>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle className="text-xl">{ticket.title}</CardTitle>
                                    <CardDescription className="mt-2 flex gap-4">
                                        <span className="flex items-center gap-1">
                                            <User className="h-3 w-3" />
                                            {ticket.created_by?.username}
                                        </span>
                                        <span className="flex items-center gap-1 capitalize">
                                            <AlertCircle className="h-3 w-3" />
                                            {ticket.priority} Priority
                                        </span>
                                    </CardDescription>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize
                                    ${ticket.status === 'resolved' ? 'bg-green-100 text-green-800' :
                                        ticket.status === 'new' ? 'bg-blue-100 text-blue-800' :
                                            'bg-yellow-100 text-yellow-800'}`}>
                                    {ticket.status.replace('_', ' ')}
                                </span>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="prose dark:prose-invert max-w-none">
                                <p className="whitespace-pre-wrap">{ticket.description}</p>
                            </div>

                            {ticket.attachment && (
                                <div className="mt-4 p-4 bg-muted/50 rounded-lg border flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-background rounded border">
                                            <Download className="h-4 w-4 text-primary" />
                                        </div>
                                        <div className="text-sm">
                                            <p className="font-medium">Attachment</p>
                                            <p className="text-xs text-muted-foreground">Click to download</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" asChild>
                                        <a href={ticket.attachment} target="_blank" rel="noopener noreferrer">
                                            Download
                                        </a>
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Comments Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MessageSquare className="h-5 w-5" />
                                Discussion
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6 mb-6 max-h-[500px] overflow-y-auto pr-2">
                                {comments.length === 0 ? (
                                    <div className="text-center text-muted-foreground py-8">
                                        No comments yet. Start the conversation!
                                    </div>
                                ) : (
                                    comments.map((comment) => (
                                        <motion.div
                                            key={comment.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className={`flex gap-4 ${comment.author?.id === user?.id ? 'flex-row-reverse' : ''
                                                }`}
                                        >
                                            <div className={`
                                                flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium
                                                ${comment.author?.role === 'admin' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}
                                            `}>
                                                {comment.author?.username?.[0]?.toUpperCase()}
                                            </div>
                                            <div className={`
                                                flex flex-col max-w-[80%]
                                                ${comment.author?.id === user?.id ? 'items-end' : 'items-start'}
                                            `}>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-sm font-medium">
                                                        {comment.author?.username}
                                                    </span>
                                                    <span className="text-xs text-muted-foreground">
                                                        {formatDate(comment.created_at)}
                                                    </span>
                                                </div>
                                                <div className={`
                                                    p-3 rounded-lg text-sm
                                                    ${comment.author?.id === user?.id
                                                        ? 'bg-primary text-primary-foreground rounded-tr-none'
                                                        : 'bg-muted rounded-tl-none'}
                                                `}>
                                                    {comment.content}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                                <div ref={commentsEndRef} />
                            </div>

                            <form onSubmit={handleCommentSubmit} className="flex gap-4">
                                <div className="flex-1">
                                    <textarea
                                        value={newComment}
                                        onChange={(e) => setNewComment(e.target.value)}
                                        placeholder="Type your message..."
                                        className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && !e.shiftKey) {
                                                e.preventDefault();
                                                handleCommentSubmit(e);
                                            }
                                        }}
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    size="icon"
                                    disabled={submitting || !newComment.trim()}
                                    className="h-[80px] w-[80px]"
                                >
                                    {submitting ? (
                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current" />
                                    ) : (
                                        <Send className="h-5 w-5" />
                                    )}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Ticket Info</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between py-2 border-b">
                                <span className="text-sm text-muted-foreground">Status</span>
                                <span className="text-sm font-medium capitalize">{ticket.status.replace('_', ' ')}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b">
                                <span className="text-sm text-muted-foreground">Priority</span>
                                <span className="text-sm font-medium capitalize">{ticket.priority}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b">
                                <span className="text-sm text-muted-foreground">Category</span>
                                <span className="text-sm font-medium capitalize">{ticket.category}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b">
                                <span className="text-sm text-muted-foreground">Created</span>
                                <span className="text-sm font-medium">{new Date(ticket.created_at).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between py-2">
                                <span className="text-sm text-muted-foreground">Last Updated</span>
                                <span className="text-sm font-medium">{new Date(ticket.updated_at).toLocaleDateString()}</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Status History */}
                    {ticket.status_history && ticket.status_history.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Status History</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {ticket.status_history.map((history) => (
                                    <div key={history.id} className="flex flex-col gap-1 border-b pb-3 last:border-0 last:pb-0">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-medium capitalize">
                                                {history.old_status ? history.old_status.replace('_', ' ') : 'Created'}
                                                {' '}&rarr;{' '}
                                                {history.new_status.replace('_', ' ')}
                                            </span>
                                            <span className="text-xs text-muted-foreground">
                                                {formatDate(history.created_at)}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center text-xs text-muted-foreground">
                                            <span>by {history.changed_by?.username}</span>
                                        </div>
                                        {history.notes && (
                                            <p className="text-xs italic mt-1">"{history.notes}"</p>
                                        )}
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TicketDetailsPage;
