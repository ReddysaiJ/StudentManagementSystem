import { useState } from "react";

function Register() {
    const [rollNumber, setRollNumber] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const register = async (event) => {
        event.preventDefault();
        setError("");

        if (!/^[0-9A-Z]{10}$/i.test(rollNumber)) {
            setError("Roll Number should be of length 10.");
            return;
        }

        if (!/^[A-Z0-9.!@#$%^&*]+@gmail\.com$/i.test(email)) {
            setError("Enter a valid Gmail address");
            return;
        }

        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,20}/.test(password)) {
            setError("Password must contain uppercase, lowercase, digit, special character and be 8-20 characters long.");
            return;
        }

        if (password != confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        const student = { rollNumber, email, password };

        try {
            const response = await fetch("http://localhost:8080/users/register",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(student),
                }
            );

            switch (response.status) {
                case 201:
                    alert("Registration Successful!");
                    window.location.href = "/login";
                    break;
                default:
                    setError("Error creating user");
            }
        } catch (err) {
            console.error(err);
            setError("Network error");
        }
    };

    return (
        <div className="container mt-5">
            <form onSubmit={register}>
                <div className="form-floating mb-3">
                    <input
                        type="text"
                        className="form-control"
                        id="rollNumber"
                        placeholder="Roll Number"
                        value={rollNumber}
                        onChange={(e) => setRollNumber(e.target.value)}
                    />
                    <label htmlFor="rollNumber">Roll Number</label>
                </div>

                <div className="form-floating mb-3">
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <label htmlFor="email">Email</label>
                </div>

                <div className="form-floating mb-3">
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <label htmlFor="password">Password</label>
                </div>

                <div className="form-floating mb-3">
                    <input
                        type="password"
                        className="form-control"
                        id="confirmPassword"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <label htmlFor="confirmPassword">Confirm Password</label>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                <button type="submit" className="btn btn-primary w-100">
                    Register
                </button>
            </form>
        </div>
    );
}

export default Register;