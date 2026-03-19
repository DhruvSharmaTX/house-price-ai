import { useState } from "react";
import PredictionForm from "./components/PredictionForm";
import PredictionHistory from "./components/PredictionHistory";
import "./App.css";

function App() {
    const [activePage, setActivePage] = useState("predict");
    const [refreshCounter, setRefreshCounter] = useState(0);

    function handlePredictionCreated() {
        setRefreshCounter((previous) => previous + 1);
    }

    return (
        <div className="app-shell">
            <header className="topbar">
                <h1>House Price Prediction System</h1>
                <nav className="navbar">
                    <button onClick={() => setActivePage("predict")}>
                        Prediction Form
                    </button>
                    <button onClick={() => setActivePage("history")}>
                        Prediction History
                    </button>
                </nav>
            </header>

            <main className="app-container">
                {activePage === "predict" && (
                    <PredictionForm onPredictionCreated={handlePredictionCreated} />
                )}

                {activePage === "history" && (
                    <PredictionHistory refreshTrigger={refreshCounter} />
                )}
            </main>
        </div>
    );
}

export default App;