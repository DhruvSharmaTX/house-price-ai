import { useEffect, useState } from "react";
import {
    getPredictionHistory,
    clearPredictionHistory,
} from "../services/api";

function PredictionHistory({ refreshTrigger }) {
    const [history, setHistory] = useState([]);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [clearing, setClearing] = useState(false);

    async function loadHistory() {
        setLoading(true);
        setError("");

        try {
            const data = await getPredictionHistory();
            setHistory(data);
        } catch (err) {
            setError(err.message || "Could not load prediction history.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadHistory();
    }, [refreshTrigger]);

    async function handleClearHistory() {
        setClearing(true);
        setError("");
        setMessage("");

        try {
            const result = await clearPredictionHistory();
            setMessage(result.message || "Prediction history cleared successfully.");
            await loadHistory();
        } catch (err) {
            setError(err.message || "Could not clear prediction history.");
        } finally {
            setClearing(false);
        }
    }

    return (
        <div className="card">
            <div className="history-header">
                <h2>Prediction History</h2>
                <button onClick={handleClearHistory} disabled={clearing || loading}>
                    {clearing ? "Clearing..." : "Clear History"}
                </button>
            </div>

            {message && <p className="success">{message}</p>}
            {loading && <p>Loading history...</p>}
            {error && <p className="error">{error}</p>}

            {!loading && history.length === 0 && !error ? (
                <p>No prediction history found.</p>
            ) : !loading ? (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Area</th>
                            <th>Bedrooms</th>
                            <th>Bathrooms</th>
                            <th>Floors</th>
                            <th>Age</th>
                            <th>Location Score</th>
                            <th>Predicted Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {history.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.area}</td>
                                <td>{item.bedrooms}</td>
                                <td>{item.bathrooms}</td>
                                <td>{item.floors}</td>
                                <td>{item.age}</td>
                                <td>{item.location_score}</td>
                                <td>₹{Number(item.predicted_price).toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : null}
        </div>
    );
}

export default PredictionHistory;