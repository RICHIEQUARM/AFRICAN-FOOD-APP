export const usePaystack = () => {
  const pay = ({ email, amount, onSuccess, onclose }) => {
    if (!window.PaystackPop) {
      alert("Payment system not loaded. Please Refreesh the page");
      console.error("PaystackPop not found");
      return;
    }

    const handler = window.PaystackPop.setup({
      key: "pk_test_523bea9d62bfabfc21124b25d2d3581817bb6c65",
      email,
      amount: Math.round(amount * 100),
      currency: "GHS",
      ref: `foodapp-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      callback: (response) => {
        console.log("Payment succesfull:", response.reference);
        onSuccess(response.reference);
      },
      onclose: () => {
        console.log("Payment closed");
        onclose?.();
      },
    });
    handler.openIframe();
  };

  return { pay };
};
