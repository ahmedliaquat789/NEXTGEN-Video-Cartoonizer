// PaymentWrapper.jsx
import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Pricing from "./Pricing";

// Replace with your own publishable key
const stripePromise = loadStripe("pk_test_51QR9pHI2OasEl3TAwDW0jUA7ZCD3O6BrPOT0L2Ztfsb6wSUzBB7tsv7dviRSsFUDd1wRPRHl2BSglIEeL5g4IiGe00YbRmbGBp");

const PaymentWrapper = () => {
  return (
    <Elements stripe={stripePromise}>
      <Pricing />
    </Elements>
  );
};

export default PaymentWrapper;
