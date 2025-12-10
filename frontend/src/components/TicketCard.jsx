/**
 * Ticket Card Component for grid/list display
 */

import { Link } from 'react-router-dom';
import {
    formatRelativeTime,
    getStatusClass,
    getStatusText,
    getPriorityClass,
    getPriorityText,
    getCategoryClass,
    getCategoryText,
    getCategoryIcon,
    getUserInitials,
} from '../utils/helpers';

const TicketCard = ({ ticket }) => {
    return (
        <Link
            to={`/tickets/${ticket.id}`}
            className={`ticket-card priority-${ticket.priority}`}
            aria-label={`View ticket: ${ticket.title}`}
        >
            <div className="ticket-card-header">
                <span className="ticket-card-id">#{ticket.id}</span>
                <span className={`badge ${getStatusClass(ticket.status)}`}>
                    {getStatusText(ticket.status)}
                </span>
            </div>

            <h3 className="ticket-card-title">{ticket.title}</h3>

            <div className="ticket-card-meta">
                <div className="ticket-card-meta-item">
                    <i className={`fas ${getCategoryIcon(ticket.category)}`} aria-hidden="true" />
                    <span className={`badge ${getCategoryClass(ticket.category)}`}>
                        {getCategoryText(ticket.category)}
                    </span>
                </div>
                <div className="ticket-card-meta-item">
                    <span className={`badge ${getPriorityClass(ticket.priority)}`}>
                        {getPriorityText(ticket.priority)}
                    </span>
                </div>
                {ticket.has_attachment && (
                    <div className="ticket-card-meta-item" title="Has attachment">
                        <i className="fas fa-paperclip" aria-hidden="true" />
                    </div>
                )}
            </div>

            <div className="ticket-card-footer">
                <div className="ticket-card-user">
                    <div className="avatar avatar-sm">
                        {getUserInitials(ticket.created_by)}
                    </div>
                    <span className="ticket-card-user-name">
                        {ticket.created_by?.full_name || ticket.created_by?.username}
                    </span>
                </div>
                <time
                    className="ticket-card-time"
                    dateTime={ticket.created_at}
                    title={new Date(ticket.created_at).toLocaleString()}
                >
                    {formatRelativeTime(ticket.created_at)}
                </time>
            </div>
        </Link>
    );
};

export default TicketCard;
