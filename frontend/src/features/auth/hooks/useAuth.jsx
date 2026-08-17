import { useState } from "react";
import { useForm } from "react-hook-form";
import {useNavigate} from 'react-router'

export const useAuth = () => {
  const [passwordStrength, setPasswordStrength] = useState(0);
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const password = watch("password", "");

  const calculatePasswordStrength = (value) => {
    let strength = 0;

    if (value.length >= 8) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[a-z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[^A-Za-z0-9]/.test(value)) strength++;

    return Math.min(strength, 5);
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPasswordStrength(calculatePasswordStrength(value));
  };

  const onRegisterSubmit = (data) => {
    console.log("Registration Data:", data);
  };

  const onLoginSubmit = (data) => {
    console.log("Login Data:", data);
  };

  const strengthText = {
    1: "Very weak password",
    2: "Weak password",
    3: "Medium password",
    4: "Strong password",
    5: "Very strong password",
  };

  return {
    register,
    handleSubmit,
    watch,
    errors,
    password,
    passwordStrength,
    strengthText,
    onRegisterSubmit,
    onLoginSubmit,
    handlePasswordChange,
    calculatePasswordStrength,
    navigate
  };
};