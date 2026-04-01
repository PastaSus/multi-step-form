import React from "react";

const PersonalInfo = () => {
  return (
    <form className="shadow-md">
      <fieldset aria-describedby="form-instructions">
        <legend className="text-2xl font-bold">Personal info</legend>
        <p id="form-instructions">
          Please provide your name, email, address, and phone number.
        </p>
        <div className="flex flex-col gap-2">
          <div className="flex flex-col">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="e.g Stephen King"
              className="placeholder:text-gray-500"
              required
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="e.g stephenking@lorem.com"
              className="placeholder:text-gray-500"
              required
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="phone-number">Phone Number</label>
            <input
              type="tel"
              name="phone-number"
              id="phone-number"
              placeholder="e.g +1 234 567 890"
              className="placeholder:text-gray-500"
              required
            />
          </div>
        </div>
        <button
          type="submit"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
        >
          Hidden Submit
        </button>
      </fieldset>
    </form>
  );
};

export default PersonalInfo;
