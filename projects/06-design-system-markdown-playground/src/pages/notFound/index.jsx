// NotFound page - Provides a reusable missing-page message if a route is added later.
const NotFound = () => (
    <main>
        <h1>Page not found</h1>
        <p>The page you requested is not part of this single-page workbench.</p>
        <a href="/">Return to Workbench</a>
    </main>
);

export default NotFound;
