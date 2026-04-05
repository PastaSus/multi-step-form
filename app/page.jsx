"use client";

import { useState } from "react";
import Stepper from "./components/Stepper";
import PersonalInfo from "./components/PersonalInfo";
import SelectPlan from "./components/SelectPlan";
import AddOns from "./components/AddOns";
import Summary from "./components/Summary";
import ThankYou from "./components/ThankYou";
import { useFormState } from "./hooks/useFormState";

export default function Home() {
  const {
    formData,
    setFormData,
    currentStep,
    errors,
    isSubmitted,
    handleNext,
    handlePrevious,
    handleSubmit,
  } = useFormState();

  const renderCurrentStep = () => {
    if (isSubmitted) {
      return <ThankYou formData={formData} />;
    }

    switch (currentStep) {
      case 1:
        return (
          <PersonalInfo
            formData={formData.personalInfo}
            setFormData={setFormData}
            errors={errors}
          />
        );
      case 2:
        return (
          <SelectPlan
            formData={formData.planSelection}
            setFormData={setFormData}
            errors={errors}
          />
        );
      case 3:
        return <AddOns formData={formData} setFormData={setFormData} />;
      case 4:
        return (
          <Summary formData={formData} onNavigateToStep={setCurrentStep} />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="bg-[url('/assets/images/bg-sidebar-mobile.svg')] bg-no-repeat md:bg-[url('/assets/images/bg-sidebar-desktop.svg')]">
        <Stepper currentStep={currentStep} />
        <div className="md:mx-auto md:my-8 md:flex md:w-2/3">
          {renderCurrentStep()}
          <div className="mt-6 flex items-center justify-between">
            {currentStep > 1 && (
              <button
                onClick={handlePrevious}
                className="font-medium text-blue-600 hover:text-blue-800"
              >
                Go Back
              </button>
            )}
            <div className="flex-1" />
            {currentStep < 4 ? (
              <button
                onClick={handleNext}
                className="rounded-lg bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700"
              >
                Next Step
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="rounded-lg bg-purple-600 px-6 py-3 text-white transition-colors hover:bg-purple-700"
              >
                Confirm
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
