import { useState } from "react";
import { gql } from "graphql-request";
import { useNavigate, useLocation } from "react-router-dom";
import { getClient } from "../api";
import Alert from "../components/Alert";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [alert, setAlert] = useState(null);

    const navigate = useNavigate();
    const location = useLocation();

    const login = async () => {
        const client = getClient();

        const mutation = gql`
      mutation {
        tokenAuth(email: "${email}", password: "${password}") {
          token
        }
      }
    `;

        try {
            const res = await client.request(mutation);
            localStorage.setItem("token", res.tokenAuth.token);
            setAlert({ message: "Login successful", type: "success" });

            setTimeout(() => {
                navigate(location.state?.from || "/jobs");
            }, 1000);
        } catch {
            setAlert({ message: "Invalid credentials", type: "error" });
        }
    };

    return (
        <div className="p-8 max-w-md mx-auto">
            <Alert
                message={alert?.message}
                type={alert?.type}
                onClose={() => setAlert(null)}
            />

            <h2 className="text-xl font-bold mb-4">Login</h2>

            <input
                className="border p-2 w-full mb-3"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                className="border p-2 w-full mb-3"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                onClick={login}
                className="bg-blue-500 text-white px-4 py-2 w-full rounded"
            >
                Login
            </button>
        </div>
    );
}