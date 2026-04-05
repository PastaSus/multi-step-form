import { useState } from "react";

export const useFormState = () => {
  const [formData, setFormData] = useState({
    personalInfo: {
      name: "",
      email: "",
      phone: "",
    },
    planSelection: {
      selectedPlan: "",
      isYearly: false,
    },
    addOns: {
      selectedAddOns: [],
    },
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Simple validation function
  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        const { name, email, phone } = formData.personalInfo;
        if (!name.trim()) newErrors.name = "Name is required";
        if (!email.trim()) newErrors.email = "Email is required";
        if (!email.includes("@")) newErrors.email = "Invalid email address";
        if (!phone.trim()) newErrors.phone = "Phone number is required";
        break;
      case 2:
        if (!formData.planSelection.selectedPlan) {
          newErrors.selectedPlan = "Please select a plan";
        }
        break;
      case 3:
        // Add-ons validation (optional)
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Navigation handlers
  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(Math.min(currentStep + 1, 4));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(Math.max(currentStep - 1, 1));
  };

  const handleSubmit = () => {
    if (validateStep(4)) {
      setIsSubmitted(true);
    }
  };

  return {
    formData,
    setFormData,
    currentStep,
    setCurrentStep,
    errors,
    isSubmitted,
    handleNext,
    handlePrevious,
    handleSubmit,
  };
};
