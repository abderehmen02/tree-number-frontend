import { Routes, Route, Link } from "react-router-dom";
import SignUp from "./pages/signUp";
import SignIn from "./pages/signIn";
import TreeView from "./components/treeView";
import { TreesView } from "./components/treesView";
import { AuthProvider } from "./providers/auth";

export default function App() {
  return (
    <div>
      <AuthProvider>
        <nav style={{ padding: 10, borderBottom: "1px solid #ccc" }}>
          <Link to="/" style={{ marginRight: 10 }}>
            Home
          </Link>
          <Link to="/signup" style={{ marginRight: 10 }}>
            Sign Up
          </Link>
          <Link to="/signin">Sign In</Link>
        </nav>

        <Routes>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/" element={<TreesView />} />
        </Routes>
      </AuthProvider>
    </div>
  );
}
