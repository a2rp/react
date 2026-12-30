// notFoundPage.jsx gives unknown URLs a clear route back into the form workflow.
import { NavLink } from "react-router-dom";

const NotFoundPage = () => (
    <section className="not-found">
        <p className="eyebrow">PAGE NOT FOUND</p>
        <h1>This desk page isn’t here.</h1>
        <p>Use the intake form to start a volunteer request.</p>
        <NavLink className="button-primary" to="/">
            Return to intake
        </NavLink>
    </section>
);

export default NotFoundPage;
