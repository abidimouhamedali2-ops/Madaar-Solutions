/**
 * Stat Card Component for dashboard
 */

const StatCard = ({ icon, iconClass = 'primary', value, label, trend, trendUp }) => {
    return (
        <div className="stat-card animate-fade-in">
            <div className={`stat-card-icon ${iconClass}`}>
                <i className={`fas ${icon}`} aria-hidden="true" />
            </div>
            <div className="stat-card-value">{value}</div>
            <div className="stat-card-label">{label}</div>
            {trend && (
                <div
                    className={`stat-card-trend ${trendUp ? 'up' : 'down'}`}
                    aria-label={`${trendUp ? 'Increased' : 'Decreased'} by ${trend}`}
                >
                    <i className={`fas fa-arrow-${trendUp ? 'up' : 'down'}`} aria-hidden="true" />
                    <span>{trend}</span>
                </div>
            )}
        </div>
    );
};

export default StatCard;
