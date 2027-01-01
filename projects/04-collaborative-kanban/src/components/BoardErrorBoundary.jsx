// BoardErrorBoundary.jsx - keeps a board rendering failure inside its own region.
import { Component } from "react";

class BoardErrorBoundary extends Component {
    state = { hasError: false };

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return (
                <section role="alert" className={this.props.className}>
                    <h2>This part of the board could not load.</h2>
                    <p>Your other board controls are still available.</p>
                    <button type="button" onClick={this.props.onRetry}>
                        Reset board panel
                    </button>
                </section>
            );
        }

        return this.props.children;
    }
}

export default BoardErrorBoundary;