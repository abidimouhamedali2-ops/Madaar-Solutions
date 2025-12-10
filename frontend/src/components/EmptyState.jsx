/**
 * Empty State Component
 */

const EmptyState = ({
    icon = 'fa-inbox',
    title = 'No items found',
    description = 'There are no items to display.',
    action,
}) => {
    return (
        <div className="empty-state animate-fade-in">
            <div className="empty-state-icon">
                <i className={`fas ${icon}`} aria-hidden="true" />
            </div>
            <h3 className="empty-state-title">{title}</h3>
            <p className="empty-state-description">{description}</p>
            {action && (
                <div className="empty-state-action">
                    {action}
                </div>
            )}
        </div>
    );
};

export default EmptyState;
