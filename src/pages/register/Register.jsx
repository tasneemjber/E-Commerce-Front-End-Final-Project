import React, { useState } from "react";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Register.css";
import backgroundImage from "./background6.png";

export default function Register() {
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const password = watch("password");

  const registerUser = async (data) => {
    setIsLoading(true);
    setServerError(null);

    const payload = {
      firstName: data.firstName,
      lastName: data.lastName,
      userName: data.userName,           // تأكد من التطابق هنا
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,  // مهم لل API
      birthOfDate: data.birthDay,        // اسم الحقل متوافق مع الـ API
    };

    try {
      const response = await axios.post(
        "https://mytshop.runasp.net/api/Account/register",
        payload
      );

      if (response.status === 200 && response.data.token) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("username", response.data.user.name);
        navigate("/");
      }
    } catch (error) {
      console.error("Registration error:", error.response?.data || error.message);
      // عرض رسالة الخطأ بشكل بسيط
      if (Array.isArray(error.response?.data)) {
        const message = error.response.data
          .map((err) => err.description)
          .join(" | ");
        setServerError(message);
      } else {
        setServerError(
          error.response?.data?.message || "An unexpected error occurred."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div
        className="image-section"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      ></div>
      <div className="form-section">
        <Form onSubmit={handleSubmit(registerUser)}>
          <h1>Welcome to T-Shop!</h1>
          <p>Create an account to start your shopping journey with us.</p>

          {serverError && <div className="text-danger mb-3">{serverError}</div>}

          <FloatingLabel label="First Name" className="mb-3">
            <Form.Control
              type="text"
              placeholder="First Name"
              {...register("firstName", { required: "First name is required" })}
            />
            {errors.firstName && (
              <div className="text-danger">{errors.firstName.message}</div>
            )}
          </FloatingLabel>

          <FloatingLabel label="Last Name" className="mb-3">
            <Form.Control
              type="text"
              placeholder="Last Name"
              {...register("lastName", { required: "Last name is required" })}
            />
            {errors.lastName && (
              <div className="text-danger">{errors.lastName.message}</div>
            )}
          </FloatingLabel>

          <FloatingLabel label="Username" className="mb-3">
            <Form.Control
              type="text"
              placeholder="Username"
              {...register("userName", { required: "Username is required" })}
            />
            {errors.userName && (
              <div className="text-danger">{errors.userName.message}</div>
            )}
          </FloatingLabel>

          <FloatingLabel label="Email address" className="mb-3">
            <Form.Control
              type="email"
              placeholder="name@example.com"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email format" },
              })}
            />
            {errors.email && (
              <div className="text-danger">{errors.email.message}</div>
            )}
          </FloatingLabel>

          <FloatingLabel label="Password" className="mb-3">
            <Form.Control
              type="password"
              placeholder="Password"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Password must be at least 6 characters" },
              })}
            />
            {errors.password && (
              <div className="text-danger">{errors.password.message}</div>
            )}
          </FloatingLabel>

          <FloatingLabel label="Confirm Password" className="mb-3">
            <Form.Control
              type="password"
              placeholder="Confirm Password"
              {...register("confirmPassword", {
                required: "Confirm password is required",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
            />
            {errors.confirmPassword && (
              <div className="text-danger">{errors.confirmPassword.message}</div>
            )}
          </FloatingLabel>

          <FloatingLabel label="Date of Birth" className="mb-3">
            <Form.Control
              type="date"
              {...register("birthDay", { required: "Date of birth is required" })}
            />
            {errors.birthDay && (
              <div className="text-danger">{errors.birthDay.message}</div>
            )}
          </FloatingLabel>

          <Button disabled={isLoading} type="submit" className="submit-btn">
            {isLoading ? "Loading..." : "Register"}
          </Button>
        </Form>
      </div>
    </div>
  );
}
