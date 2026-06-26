import { useState } from "react";
import { useNavigate } from 'react-router-dom';

function Login() {
    const [rollNumber, setRollNumber] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const login = async (event) => {
        event.preventDefault();
        setError("");

        if (!/^[0-9A-Z]{10}$/i.test(rollNumber)) {
            setError("Roll Number should be of length 10.");
            return;
        }

        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,20}/.test(password)) {
            setError("Wrong password");
            return;
        }

        try {
            // const params = new URLSearchParams();
            // params.append("rollNumber", rollNumber);
            // params.append("password", password);

            const response = await fetch("http://localhost:8080/users/login", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({rollNumber, password}),
            });
            switch (response.status) {
                case 200:
                    alert("Login Successful");
                    if (response.ok && !response.redirected) {
                        navigate("/dashboard");
                    }
                    break;

                case 401:
                    setError("Roll number and password mismatch");
                    break;

                default:
                    setError("Error calling API");
            }
        } catch (err) {
            console.error(err);
            setError("Network error!");
        }
    }

    return (
        <div>
            <form onSubmit={login} className="m-5">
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
                        type="password"
                        className="form-control"
                        id="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <label htmlFor="password">Password</label>
                </div>

                {error && <div className="text-danger mb-3">{error}</div>}

                <button type="submit" className="btn btn-primary w-100">
                    Login
                </button>
            </form>
        </div>
    )
}

export default Login;