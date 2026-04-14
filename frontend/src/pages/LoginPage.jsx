import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/api";
import { isStrongPassword, isValidEmail } from "../utils/validation";

const initialForm = {
  email: "",
  password: ""
};

function LoginPage() {
  const navigate = useNavigate();
  const { saveAuth } = useAuth();
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    setFormData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!isValidEmail(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!isStrongPassword(formData.password)) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    try {
      setLoading(true);
      const data = await loginUser(formData);
      saveAuth(data.token, data.user);
      setSuccess("Login successful. Redirecting to dashboard...");

      setTimeout(() => {
        navigate("/dashboard");
      }, 800);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Unable to login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      title="Welcome back"
      subtitle="Login to continue to your secure dashboard."
      fields={[
        { name: "email", label: "Email", type: "email", placeholder: "Enter your email" },
        { name: "password", label: "Password", type: "password", placeholder: "Enter your password" }
      ]}
      formData={formData}
      onChange={handleChange}
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
      success={success}
      buttonText="Login"
      footerText="Don't have an account?"
      footerLink="/signup"
      footerLabel="Sign Up"
    />
  );
}

export default LoginPage;
