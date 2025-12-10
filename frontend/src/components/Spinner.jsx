/**
 * Loading Spinner Component
 */

const Spinner = ({ size = 'md', className = '' }) => {
    const sizeClass = {
        sm: 'spinner-sm',
        md: '',
        lg: 'spinner-lg',
    }[size];

    return (
        <div
            className={`spinner ${sizeClass} ${className}`}
            role="status"
            aria-label="Loading"
        >
            <span className="sr-only">Loading...</span>
        </div>
    );
};

export default Spinner;
