import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { appConfig } from "../config/main";
import { useAuth } from "../store/auth";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const { setToken } = useAuth();

  const signupMutation = useMutation({
    mutationFn: async (newUser: {
      email: string;
      password: string;
      username?: string;
    }) => {
      const res = await fetch(`${appConfig.backendUrl}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });
      const data = await res.json();
      console.log("data");
      const userInfo = data.user;
      const token = userInfo.access_token;
      console.log("token", token);
      if (token) {
        setToken(token);
        localStorage.setItem("token", token);
      }
      if (!res.ok) throw new Error(data.error || "Failed to signup");
      return data;
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    signupMutation.mutate({ email, password, username });
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Sign Up</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <br />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <br />

        <input
          placeholder="Username (optional)"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br />
        <br />

        <button type="submit" disabled={signupMutation.isPending}>
          {signupMutation.isPending ? "Loading..." : "Create Account"}
        </button>
      </form>

      {signupMutation.isError && (
        <p style={{ color: "red" }}>
          {(signupMutation.error as Error).message}
        </p>
      )}

      {signupMutation.isSuccess && (
        <p style={{ color: "green" }}>✅ Account created successfully!</p>
      )}
    </div>
  );
}
