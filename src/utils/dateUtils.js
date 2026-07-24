export const formatDateTime = (timestamp) => {
    if (!timestamp) return "-";
    const date = new Date(timestamp);
    return date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

export const formatDateOnly = (timestamp) => {
    if (!timestamp) return "-";
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

export const formatYear = (timestamp) => {
    if (!timestamp) return "-";
    return new Date(timestamp).getFullYear();
};

export const formatMonth = (timestamp) => {
    if (!timestamp) return "-";
    return new Date(timestamp).toLocaleString("en-IN", {
        month: "long",
    });
};
