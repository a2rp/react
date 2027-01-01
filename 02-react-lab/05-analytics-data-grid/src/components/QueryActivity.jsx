// QueryActivity.jsx - shares cache and URL-transition status through a render prop.
const QueryActivity = ({ isFetching, isPending, generatedAt, children }) => {
    const message = isFetching
        ? "Refreshing in the background. Showing the last available results."
        : `Sample response updated ${new Date(generatedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`;

    return children({ message, updating: isPending });
};

export default QueryActivity;
