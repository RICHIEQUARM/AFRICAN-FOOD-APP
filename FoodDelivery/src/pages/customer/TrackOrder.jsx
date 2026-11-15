import { Link } from "react-router-dom";

export default function TrackOrder() {
  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl mt-3 mb-5 font-bold text-red-400 text-center w-md h-lg">
        Track Your Order
      </h1>
      <div className="border-gray-300 border-2 border-r-2 mx-auto p-5 w-lg rounded-3xl">
        <p className="mb-4 text-2xl text-center font-bold">
          Enter your order ID.
        </p>

        <form className="mb-3 space-x-4 ">
          <input type="text" placeholder="Order ID" />
          <button type="submit">Track Order</button>
        </form>
        <div className=" space-y-2 ">
          {/* Example order status, replace with dynamic data */}
          <p>Order ID: 12345</p>
          <p>Status: In Transit</p>
          <div className="flex text-center ">
            <Link
              to="/customer/home"
              className="btn border-2 rounded-xl bg-red-300 p-2 "
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
