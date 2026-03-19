import { useState } from "react";
import { predictPrice } from "../services/api";

function PredictionForm({ onPredictionCreated }) {
    const [formData, setFormData] = useState({
        area: "",
        bedrooms: "",
        bathrooms: "",
        floors: "",
        age: "",
        location_score: "",
    });

    const [formErrors, setFormErrors] = useState({});
    const [predictedPrice, setPredictedPrice] = useState(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));

        setFormErrors((previousErrors) => ({
            ...previousErrors,
            [name]: "",
        }));
    }

    function validateForm() {
        const errors = {};

        if (!formData.area || Number(formData.area) <= 0) {
            errors.area = "Area must be greater than 0";
        }

        if (!formData.bedrooms || Number(formData.bedrooms) <= 0) {
            errors.bedrooms = "Bedrooms must be greater than 0";
        }

        if (!formData.bathrooms || Number(formData.bathrooms) <= 0) {
            errors.bathrooms = "Bathrooms must be greater than 0";
        }

        if (!formData.floors || Number(formData.floors) <= 0) {
            errors.floors = "Floors must be greater than 0";
        }

        if (formData.age === "" || Number(formData.age) < 0) {
            errors.age = "Age cannot be negative";
        }

        if (
            formData.location_score === "" ||
            Number(formData.location_score) < 1 ||
            Number(formData.location_score) > 10
        ) {
            errors.location_score = "Location score must be between 1 and 10";
        }

        return errors;
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setMessage("");
        setPredictedPrice(null);

        const errors = validateForm();
        setFormErrors(errors);

        if (Object.keys(errors).length > 0) {
            return;
        }

        setLoading(true);

        try {
            const payload = {
                area: Number(formData.area),
                bedrooms: Number(formData.bedrooms),
                bathrooms: Number(formData.bathrooms),
                floors: Number(formData.floors),
                age: Number(formData.age),
                location_score: Number(formData.location_score),
            };

            const result = await predictPrice(payload);

            setMessage(result.message || "Prediction created successfully.");
            setPredictedPrice(result.predicted_price);

            if (onPredictionCreated) {
                onPredictionCreated();
            }
        } catch (err) {
            setError(err.message || "Could not get prediction. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="card">
            <h2>House Price Prediction</h2>

            <form onSubmit={handleSubmit} className="form-grid">
                <div>
                    <input
                        type="number"
                        name="area"
                        placeholder="Area"
                        value={formData.area}
                        onChange={handleChange}
                        disabled={loading}
                    />
                    {formErrors.area && <p className="error">{formErrors.area}</p>}
                </div>

                <div>
                    <input
                        type="number"
                        name="bedrooms"
                        placeholder="Bedrooms"
                        value={formData.bedrooms}
                        onChange={handleChange}
                        disabled={loading}
                    />
                    {formErrors.bedrooms && <p className="error">{formErrors.bedrooms}</p>}
                </div>

                <div>
                    <input
                        type="number"
                        name="bathrooms"
                        placeholder="Bathrooms"
                        value={formData.bathrooms}
                        onChange={handleChange}
                        disabled={loading}
                    />
                    {formErrors.bathrooms && <p className="error">{formErrors.bathrooms}</p>}
                </div>

                <div>
                    <input
                        type="number"
                        name="floors"
                        placeholder="Floors"
                        value={formData.floors}
                        onChange={handleChange}
                        disabled={loading}
                    />
                    {formErrors.floors && <p className="error">{formErrors.floors}</p>}
                </div>

                <div>
                    <input
                        type="number"
                        name="age"
                        placeholder="Age"
                        value={formData.age}
                        onChange={handleChange}
                        disabled={loading}
                    />
                    {formErrors.age && <p className="error">{formErrors.age}</p>}
                </div>

                <div>
                    <input
                        type="number"
                        name="location_score"
                        placeholder="Location Score (1-10)"
                        value={formData.location_score}
                        onChange={handleChange}
                        disabled={loading}
                    />
                    {formErrors.location_score && (
                        <p className="error">{formErrors.location_score}</p>
                    )}
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Predicting..." : "Predict Price"}
                </button>
            </form>

            {message && <p className="success">{message}</p>}
            {predictedPrice !== null && (
                <h3>Predicted Price: ₹{Number(predictedPrice).toFixed(2)}</h3>
            )}
            {error && <p className="error">{error}</p>}
        </div>
    );
}

export default PredictionForm;