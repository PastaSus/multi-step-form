import React from "react";
import { useFormState } from "@/hooks/useFormState";

const steps = [
  { id: 1, label: "Your info" },
  { id: 2, label: "Select plan" },
  { id: 3, label: "Add-ons" },
  { id: 4, label: "Summary" },
];

const Stepper = ({ currentStep }) => {
  return (
    <div className="relative">
      <nav className="">
        <ol className="flex list-none gap-4 p-4 xl:flex-col">
          {steps.map((step) => (
            <li
              className="flex items-center justify-center xl:gap-6"
              key={step.id}
            >
              <span className="w-5 rounded-full text-center">{step.id}</span>
              <div className="hidden uppercase xl:flex xl:flex-col">
                <span className="text-xs">Step {step.id}</span>
                <span className="font-semibold">{step.label}</span>
              </div>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
};

export default Stepper;
