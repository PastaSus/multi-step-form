"use client";

import React from "react";
import { useFormState } from "@/hooks/useFormState";
import { planSelectionSchema } from "@/validation/schemas";
import { plans } from "@/constants/plans";

const SelectPlan = ({ formData, setFormData, errors }) => {
  const handlePlanSelect = (planId) => {
    setFormData((prev) => ({
      ...prev,
      planSelection: { ...prev.planSelection, selectedPlan: planId },
    }));
  };

  const handleBillingToggle = () => {
    setFormData((prev) => ({
      ...prev,
      planSelection: {
        ...prev.planSelection,
        isYearly: !prev.planSelection.isYearly,
      },
    }));
  };

  const isYearly = formData.isYearly || false;
  const selectedPlan = formData.selectedPlan || "";

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Select your plan</h1>
      <p className="mb-6 text-gray-600">
        Choose your subscription plan and billing cycle.
      </p>

      {errors.selectedPlan && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3">
          <p className="text-sm font-medium text-red-600">
            {errors.selectedPlan}
          </p>
        </div>
      )}

      <div className="mb-8 grid grid-cols-3 gap-4">
        {plans.map((plan) => (
          <div
            key={plan.id}
            onClick={() => handlePlanSelect(plan.id)}
            className={`cursor-pointer rounded-lg border-2 p-4 transition-all hover:border-blue-500 ${
              selectedPlan === plan.id
                ? "border-blue-500 bg-blue-50"
                : errors.selectedPlan
                  ? "border-red-500 hover:border-red-500"
                  : "border-gray-200 hover:bg-gray-50"
            }`}
          >
            <div className="mb-3">
              <img
                src={plan.icon}
                alt={`${plan.name} icon`}
                className="h-10 w-10"
              />
            </div>
            <h3 className="mb-1 font-semibold text-blue-600">{plan.name}</h3>
            <p className="mb-1 text-sm text-gray-600">
              ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}/
              {isYearly ? "yr" : "mo"}
            </p>
            {isYearly && (
              <p className="text-xs font-medium text-blue-600">
                {plan.yearlyDiscount}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center space-x-4 rounded-lg bg-gray-50 p-4">
        <span
          className={`font-medium ${!isYearly ? "text-blue-600" : "text-gray-500"}`}
        >
          Monthly
        </span>
        <button
          onClick={handleBillingToggle}
          className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600 transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              isYearly ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
        <span
          className={`font-medium ${isYearly ? "text-blue-600" : "text-gray-500"}`}
        >
          Yearly
        </span>
      </div>
    </div>
  );
};

export default SelectPlan;
