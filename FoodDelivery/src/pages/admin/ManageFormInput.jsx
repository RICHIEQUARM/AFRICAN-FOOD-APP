import React from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function ManageFormInput() {
  const [step, setStep] = useState(1);
  const [user] = useState(null);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm();

  const nextStep = async () => {
    const valid = await trigger(); // validate before moving to next
    if (valid) setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  const onSubmit = async () => {
    if (!user) {
      alert("Please log in before placing an order.");
      return;
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-xl">
      {/* Progress Indicator */}
      <div className="flex justify-between mb-6 px-2">
        {["Info", "Address", "Payment", "Confirm"].map((label, i) => (
          <div
            key={i}
            className={`flex-1 text-center text-sm font-medium px-2 ${
              step === i + 1 ? "text-red-500" : "text-gray-400"
            }`}
          >
            {label}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* STEP 1: Customer Info */}
        {step === 1 && (
          <>
            <input
              type="text"
              placeholder="Full Name"
              {...register("name", { required: "Name is required" })}
              className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-red-500"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}

            <input
              type="email"
              placeholder="Email"
              {...register("email", { required: "Email is required" })}
              className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-red-500"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}

            <input
              type="tel"
              placeholder="Phone Number"
              {...register("phone", { required: "Phone number is required" })}
              className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-red-500"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm">{errors.phone.message}</p>
            )}
          </>
        )}

        {/* STEP 2: Delivery Address */}
        {step === 2 && (
          <>
            <input
              type="text"
              placeholder="Street Address"
              {...register("address", { required: "Address is required" })}
              className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-red-500"
            />
            {errors.address && (
              <p className="text-red-500 text-sm">{errors.address.message}</p>
            )}

            <input
              type="text"
              placeholder="City"
              {...register("city", { required: "City is required" })}
              className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-red-500"
            />
            {errors.city && (
              <p className="text-red-500 text-sm">{errors.city.message}</p>
            )}

            <input
              type="text"
              placeholder="Postal Code"
              {...register("postal", { required: "Postal Code is required" })}
              className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-red-500"
            />
            {errors.postal && (
              <p className="text-red-500 text-sm">{errors.postal.message}</p>
            )}
          </>
        )}

        {/* STEP 3: Payment */}
        {step === 3 && (
          <div className="space-y-4 p-3">
            <label className="flex items-center gap-2 border p-3 rounded-xl cursor-pointer">
              <input
                type="radio"
                value="card"
                {...register("payment", { required: true })}
              />
              💳 Credit/Debit Card
            </label>

            <label className="flex items-center gap-2 border p-3 rounded-xl cursor-pointer">
              <div className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-xl">
                <input
                  type="radio"
                  value="momo"
                  {...register("payment", { required: true })}
                />
                📱 Mobile Money
              </div>
            </label>

            <label className="flex items-center gap-2 border p-3 rounded-xl cursor-pointer">
              <input
                type="radio"
                value="cash"
                {...register("payment", { required: true })}
              />
              💵 Cash on Delivery
            </label>
            {errors.payment && (
              <p className="text-red-500 text-sm">Select a payment method</p>
            )}
          </div>
        )}

        {/* STEP 4: Confirm Order */}
        {step === 4 && (
          <div className="text-center space-y-3">
            <h3 className="text-lg font-semibold">Confirm Your Order ✅</h3>
            <p className="text-gray-500">
              Review your details and place the order.
            </p>
            <button
              type="submit"
              className="w-full bg-green-500 text-white py-3 rounded-xl hover:bg-green-600 transition"
            >
              Place Order
            </button>
          </div>
        )}
      </form>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-6">
        {step > 1 && (
          <button
            onClick={prevStep}
            className="px-6 py-2 bg-gray-200 rounded-xl"
          >
            Back
          </button>
        )}
        {step < 4 && (
          <button
            onClick={nextStep}
            className="px-6 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}
