"use client";

import React from "react";
import { useFormState } from "@/hooks/useFormState";
import { formSchema } from "@/validation/schemas";
import { addOns } from "@/constants/plans";

const Summary = ({ formData, onNavigateToStep }) => {
  const planPrices = {
    arcade: { monthly: 9, yearly: 90 },
    advanced: { monthly: 12, yearly: 120 },
    pro: { monthly: 15, yearly: 150 },
  };

  const selectedPlan = formData.planSelection.selectedPlan || "";
  const isYearly = formData.planSelection.isYearly || false;
  const selectedPlanPrice =
    selectedPlan && planPrices[selectedPlan]
      ? planPrices[selectedPlan][isYearly ? "yearly" : "monthly"]
      : 0;

  const selectedAddOnIds = formData.addOns.selectedAddOns || [];
  const addonsTotal = selectedAddOnIds.reduce((total, addOnId) => {
    const addOn = addOns.find((a) => a.id === addOnId);
    if (addOn) {
      return total + (isYearly ? addOn.yearlyPrice : addOn.monthlyPrice);
    }
    return total;
  }, 0);

  const totalAmount = selectedPlanPrice + addonsTotal;
  const billingPeriod = isYearly ? "year" : "month";
  const billingAbbrev = isYearly ? "yr" : "mo";

  const formatPlanName = (plan) => {
    return plan.charAt(0).toUpperCase() + plan.slice(1);
  };

  const getAddOnById = (id) => {
    return addOns.find((addOn) => addOn.id === id);
  };

  const handleChangePlan = () => {
    if (onNavigateToStep) {
      onNavigateToStep(2);
    }
  };

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Finishing up</h1>
      <p className="mb-6 text-gray-600">
        Double-check everything looks OK before confirming.
      </p>

      <div className="mb-6 rounded-lg bg-blue-50 p-6">
        <div className="flex items-center justify-between border-b border-gray-200 pb-4">
          <div>
            <h3 className="text-lg font-bold text-blue-600">
              {selectedPlan ? formatPlanName(selectedPlan) : "No plan selected"}
              ({isYearly ? "Yearly" : "Monthly"})
            </h3>
            <button
              onClick={handleChangePlan}
              className="text-sm text-blue-500 underline hover:text-blue-600"
            >
              Change
            </button>
          </div>
          <div className="text-lg font-bold text-blue-600">
            ${selectedPlanPrice}/{billingAbbrev}
          </div>
        </div>

        {selectedAddOnIds.length > 0 && (
          <div className="space-y-3 pt-4">
            {selectedAddOnIds.map((addOnId, index) => {
              const addOn = getAddOnById(addOnId);
              if (!addOn) return null;

              const price = isYearly ? addOn.yearlyPrice : addOn.monthlyPrice;

              return (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{addOn.name}</span>
                  <span className="text-sm text-blue-600">
                    +${price}/{billingAbbrev}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between rounded-lg bg-gray-50 px-6 py-4">
        <span className="text-gray-600">Total (per {billingPeriod})</span>
        <span className="text-xl font-bold text-blue-600">
          +${totalAmount}/{billingAbbrev}
        </span>
      </div>
    </div>
  );
};

export default Summary;
