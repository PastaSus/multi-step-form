"use client";

import React from "react";
import { useFormState } from "@/hooks/useFormState";
import { addOnsSchema } from "@/validation/schemas";
import { addOns } from "@/constants/plans";

const AddOns = ({ formData, setFormData }) => {
  const handleAddOnToggle = (addOnId) => {
    setFormData((prev) => {
      const currentAddOns = prev.addOns.selectedAddOns || [];
      const isSelected = currentAddOns.includes(addOnId);

      return {
        ...prev,
        addOns: {
          selectedAddOns: isSelected
            ? currentAddOns.filter((id) => id !== addOnId)
            : [...currentAddOns, addOnId],
        },
      };
    });
  };

  const isYearly = formData.planSelection.isYearly || false;
  const selectedAddOns = formData.addOns.selectedAddOns || [];

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Pick add-ons</h1>
      <p className="mb-6 text-gray-600">
        Add-ons help enhance your gaming experience.
      </p>

      <div className="space-y-4">
        {addOns.map((addOn) => {
          const isSelected = selectedAddOns.includes(addOn.id);
          const price = isYearly ? addOn.yearlyPrice : addOn.monthlyPrice;
          const period = isYearly ? "yr" : "mo";

          return (
            <div
              key={addOn.id}
              onClick={() => handleAddOnToggle(addOn.id)}
              className={`cursor-pointer rounded-lg border-2 p-4 transition-all hover:border-blue-500 ${
                isSelected
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div
                    className={`flex h-5 w-5 items-center justify-center rounded border-2 transition-all ${
                      isSelected
                        ? "border-blue-600 bg-blue-600"
                        : "border-gray-300"
                    }`}
                  >
                    {isSelected && (
                      <svg
                        className="h-3 w-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>

                  <div>
                    <h3 className="mb-1 font-semibold text-blue-600">
                      {addOn.name}
                    </h3>
                    <p className="text-sm text-gray-600">{addOn.description}</p>
                  </div>
                </div>

                <div className="font-medium text-blue-600">
                  +${price}/{period}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AddOns;
