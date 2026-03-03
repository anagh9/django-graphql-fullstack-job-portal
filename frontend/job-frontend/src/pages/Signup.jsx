import { useState } from "react";
import { gql } from "graphql-request";
import { useNavigate } from "react-router-dom";
import { getClient } from "../api";
import Alert from "../components/Alert";

export default function Signup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [alert, setAlert] = useState(null);

    const navigate = useNavigate();

    const signup = async () => {
        if (!email || !password) {
            setAlert({ message: "Email and password required", type: "error" });
            return;
        }

        const client = getClient();

        const mutation = gql`
      mutation Signup($email: String!, $password: String!) {
        signup(email: $email, password: $password) {
          message
        }
      }
    `;

        try {
            const res = await client.request(mutation, {
                email,
                password,
            });

            setAlert({ message: res.signup.message, type: "success" });

            setTimeout(() => {
                navigate("/login");
            }, 1200);

        } catch (err) {
            setAlert({
                message: err.response?.errors?.[0]?.message || "Signup failed",
                type: "error",
            });
        }
    };

    return (
        <div className="p-8 max-w-md mx-auto">

            <Alert
                message={alert?.message}
                type={alert?.type}
                onClose={() => setAlert(null)}
            />

            <h2 className="text-xl font-bold mb-4">Signup</h2>

            <input
                className="border p-2 w-full mb-3"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                className="border p-2 w-full mb-3"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                onClick={signup}
                className="bg-green-500 text-white px-4 py-2 w-full rounded"
            >
                Signup
            </button>
        </div>
    );
}