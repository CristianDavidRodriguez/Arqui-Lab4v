import React from "react";
import { useQuery } from "@apollo/client";
import { GET_ALL_CREDITS } from "../graphql/queries";

export default function CreditList() {
  const { data, loading } = useQuery(GET_ALL_CREDITS);

  if (loading) return <p className="text-center">Loading...</p>;

  return (
    <div className="bg-white shadow rounded p-4">
      <h2 className="text-xl font-semibold mb-3">All Credits</h2>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b">
            <th>Name</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.allCredits.map((c) => (
            <tr key={c.id} className="border-b">
              <td>{c.clientName}</td>
              <td>${c.amount}</td>
              <td>{c.category}</td>
              <td className="font-bold">{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
