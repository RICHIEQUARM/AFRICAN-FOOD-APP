import { onAuthStateChanged } from "firebase/auth";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { auth, db } from "../../services/firebase";
import Orders from "./Orders";
import OrderHistory from "./OrderHistory";
import { Link } from "react-router";
import { getAuth } from "firebase/auth";
import { useCart } from "../../context/CartContext";
import { usePaystack } from "../../hooks/usePaystack";

export default function CheckoutForm() {
  const [step, setStep] = useState(1);
  const [user, setUser] = useState(null);
  const { pay } = usePaystack();

  const { cart, clearCart } = useCart();

  // eslint-disable-next-line no-unused-vars
  const [orders, setOrders] = useState([]);

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);

      if (firebaseUser) {
        setValue("name", firebaseUser.displayName || "");
        setValue("email", firebaseUser.email || "");
      }
    });

    return () => unsubscribe();
  }, [setValue]);

  const nextStep = async () => {
    const valid = await trigger(); // validate before moving to next
    if (valid) setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  const orderTotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );

  const submitOrder = async (data, paystackReference) => {
    const auth = getAuth();
    const currentUser = auth.currentUser;

    if (!currentUser) return;

    try {
      const idToken = await currentUser.getIdToken();

      const orderItems = cart.map((item) => ({
        food: item.id,
        quantity: item.quantity,
      }));
      console.log(orderItems);

      const res = await fetch("http://127.0.0.1:8000/api/orders/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          ...data,
          items: orderItems,
          userId: currentUser.uid,
          paystack_reference: paystackReference,
        }),
      });

      const result = await res.json();
      console.log("Step 1: Django Done", result);

      if (!res.ok) {
        console.error("Order failed:", result);
        alert("Order failed. Please try again.");
        return;
      }

      setOrders((prevOrders) => [...prevOrders, result]);
      alert("Order placed successfully");

      clearCart();
      reset();

      await addDoc(collection(db, "Orders"), {
        ...data,
        items: orderItems,
        paystack_reference: paystackReference,
        userId: user.uid,
        createdAt: serverTimestamp(),
      });
      console.log("Step 2: Firebase Done");
      alert("Order placed successfuly");
      clearCart();
      reset();
      setStep(1);
    } catch (error) {
      console.error("Order submission error", error);
      alert("Something went wrong ❌", error.message);
    }
  };

  const onSubmit = async (data) => {
    console.log("Cart On Submit:", cart);
    console.log("Cart length:", cart.length);
    console.log("User:", user);
    console.log("Data:", data);

    if (!user) {
      alert("log in before signing in");
      return;
    }

    //if payments is through cash
    if (data.payment === "cash") {
      await submitOrder(data, null);
      return;
    }

    pay({
      email: data.email,
      amount: orderTotal,
      onSuccess: async (reference) => {
        await submitOrder(data, reference);
      },
      onclose: () => {
        alert("Payments Cancelled.Your order was not placed.");
      },
    });

    if (cart.length === 0) {
      alert("Your Cart is empty, add an item before clearing Cart ");
      return;
    }
  };

  return (
    <section className="flex flex-col items-center justify-center  p-2 mt-5">
      <div className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-xl  ">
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

        {/* <section>
            <ManageFormInput />
          </section> */}
        <div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* STEP 1: Customer Info */}
            {step === 1 && (
              <>
                <input
                  type="text"
                  placeholder="Full Name"
                  {...register("name", { required: true })}
                  className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-red-500"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm">{errors.name.message}</p>
                )}

                <input
                  type="email"
                  placeholder="Email"
                  {...register("email", { required: true })}
                  className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-red-500"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email.message}</p>
                )}

                <input
                  type="tel"
                  placeholder="Phone Number"
                  {...register("phone", { required: true })}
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
                  {...register("address", { required: true })}
                  className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-red-500"
                />
                {errors.address && (
                  <p className="text-red-500 text-sm">
                    {errors.address.message}
                  </p>
                )}

                <input
                  type="text"
                  placeholder="City"
                  {...register("city", { required: true })}
                  className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-red-500"
                />
                {errors.city && (
                  <p className="text-red-500 text-sm">{errors.city.message}</p>
                )}

                <input
                  type="text"
                  placeholder="Postal Code"
                  {...register("postal", { required: true })}
                  className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-red-500"
                />
                {errors.postal && (
                  <p className="text-red-500 text-sm">
                    {errors.postal.message}
                  </p>
                )}
              </>
            )}

            {/* STEP 3: Payment */}
            {step === 3 && (
              <div className="space-y-4 p-3">
                <label className="flex items-center gap-2 border p-3 rounded-xl cursor-pointer">
                  <input type="radio" value="card" {...register("payment")} />
                  💳 Credit/Debit Card
                </label>

                <label className="flex items-center gap-2 border p-3 rounded-xl cursor-pointer">
                  <div className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-xl">
                    <input type="radio" value="momo" {...register("payment")} />
                    📱 Mobile Money
                  </div>
                </label>

                <label className="flex items-center gap-2 border p-3 rounded-xl cursor-pointer">
                  <input type="radio" value="cash" {...register("payment")} />
                  💵 Cash on Delivery
                </label>
                {errors.payment && (
                  <p className="text-red-500 text-sm">
                    Select a payment method
                  </p>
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
        </div>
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

      <div className="mt-5 w-100px  border-2 rounded-4xl border-pink-200 bg-gray-200 pl-10 pr-10 pt-2 pb-2">
        <h2>
          <Link to="/OrderHistory"> Orders </Link>
        </h2>
      </div>

      <div className="w-full max-w-6xl mt-2 ">
        <Orders />
      </div>
    </section>
  );
}
