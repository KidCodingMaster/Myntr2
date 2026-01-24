import React, { useState } from "react";

export function SignupForm() {
    const [formData, setFormData] = useState({ 'name': '', 'password': '' })

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await fetch('http://localhost:8000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const result = await response.json();
            console.log(result.message);
        }
        catch (error) {
            console.error('Error:', error);
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit} className="login-form">
                <div className="login-links">
                    <input
                        name="name"
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <input
                        name="password"
                        type="password"
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                </div>

                {/* Put button in its own block so it sits on the next line */}
                <div className="form-actions">
                    <button type="submit" className="login-submit">Send to JSON</button>
                </div>
            </form>
        </>
    )
}