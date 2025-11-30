import React from "react";
import CreditList from "../components/CreditList";
import CreditForm from "../components/CreditForm";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-center">Credit Management</h1>

      <CreditForm />
      <div className="my-6"></div>
      <CreditList />
    </div>
  );
}
