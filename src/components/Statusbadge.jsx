const StatusBadge = ({ status }) => {
    const safeStatus = (status || "pending").toLowerCase();

    const styles = {
        pending: {
            backgroundColor: 'rgba(255, 168, 0, 0.15)',
            color: '#ffa800',
            borderColor: 'rgba(255, 168, 0, 0.2)',
        },

        requested: {
            backgroundColor: 'rgba(59, 130, 246, 0.15)',
            color: '#3b82f6',
            borderColor: 'rgba(59, 130, 246, 0.2)',
        },

        approve: {   // ✅ changed from approved
            backgroundColor: 'rgba(0, 217, 142, 0.15)',
            color: '#00d98e',
            borderColor: 'rgba(0, 217, 142, 0.2)',
        },

        reject: {   // ✅ changed from rejected
            backgroundColor: 'rgba(239, 68, 68, 0.15)',
            color: '#ef4444',
            borderColor: 'rgba(239, 68, 68, 0.2)',
        },
    };

    const dotColors = {
        pending: '#ffa800',
        requested: '#3b82f6',
        approve: '#00d98e',
        reject: '#ef4444',
    };

    const currentStyle = styles[safeStatus] || styles.pending;
    const dotColor = dotColors[safeStatus] || dotColors.pending;

    return (
        <span
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                borderRadius: '9999px',
                border: '1px solid',
                ...currentStyle,
                padding: '0.125rem 0.625rem',
                fontSize: '0.75rem',
                fontWeight: 500,
                textTransform: 'capitalize',
            }}
        >
            <span
                style={{
                    marginRight: '0.375rem',
                    height: '6px',
                    width: '6px',
                    borderRadius: '50%',
                    backgroundColor: dotColor,
                }}
            />
            {safeStatus}
        </span>
    );
};

export default StatusBadge;