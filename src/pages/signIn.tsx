import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { appConfig } from "../config/main";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signInMutation = useMutation({
    mutationFn: async (loginData: { email: string; password: string }) => {
      const res = await fetch(`${appConfig.backendUrl}/auth/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to sign in");
      return data;
    },
    onSuccess: (data) => {
      localStorage.setItem("token", data.access_token);
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    signInMutation.mutate({ email, password });
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Sign In</h2>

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

        <button type="submit" disabled={signInMutation.isPending}>
          {signInMutation.isPending ? "Loading..." : "Sign In"}
        </button>
      </form>

      {signInMutation.isError && (
        <p style={{ color: "red" }}>
          {(signInMutation.error as Error).message}
        </p>
      )}

      {signInMutation.isSuccess && (
        <p style={{ color: "green" }}>✅ Logged in successfully!</p>
      )}
    </div>
  );
}
