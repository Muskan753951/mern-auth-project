import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";
import { signupUser } from "../services/api";
import { isStrongPassword, isValidEmail } from "../utils/validation";

const initialForm = {
  name: "",
  email: "",
  password: ""
};

function SignupPage() {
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

    if (!formData.name.trim()) {
      setError("Name is required.");
      return;
    }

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
      const data = await signupUser(formData);
      saveAuth(data.token, data.user);
      setSuccess("Signup successful. Redirecting to dashboard...");

      setTimeout(() => {
        navigate("/dashboard");
      }, 800);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Unable to create account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      title="Create account"
      subtitle="Start with a secure account and access your protected dashboard."
      fields={[
        { name: "name", label: "Full Name", type: "text", placeholder: "Enter your name" },
        { name: "email", label: "Email", type: "email", placeholder: "Enter your email" },
        { name: "password", label: "Password", type: "password", placeholder: "At least 6 characters" }
      ]}
      formData={formData}
      onChange={handleChange}
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
      success={success}
      buttonText="Sign Up"
      footerText="Already have an account?"
      footerLink="/login"
      footerLabel="Login"
    />
  );
}

export default SignupPage;
