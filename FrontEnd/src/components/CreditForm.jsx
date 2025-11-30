import React, { useState } from "react";
import { useMutation } from "@apollo/client";
import { REQUEST_CREDIT } from "../graphql/mutations";
import { GET_ALL_CREDITS } from "../graphql/queries";

export default function CreditForm() {
  const [form, setForm] = useState({
    clientName: "",
    clientIdentifier: "",
    amount: "",
    interestRate: "",
    termMonths: "",
    category: "PERSONAL",
    notes: "",
  });

  const [createCredit] = useMutation(REQUEST_CREDIT, {
    refetchQueries: [{ query: GET_ALL_CREDITS }],
  });

  const submit = (e) => {
    e.preventDefault();
    createCredit({
      variables: {
        ...form,
        amount: parseFloat(form.amount),
        interestRate: parseFloat(form.interestRate),
        termMonths: parseInt(form.termMonths),
      },
    });
  };

  return (
    <form
      className="bg-white shadow rounded p-4 grid gap-3"
      onSubmit={submit}
    >
      <h2 className="text-xl font-semibold">Request Credit</h2>

      <input className="p-2 border rounded"
        placeholder="Client name"
        onChange={(e) => setForm({ ...form, clientName: e.target.value })}
      />

      <input className="p-2 border rounded"
        placeholder="Client identifier"
        onChange={(e) => setForm({ ...form, clientIdentifier: e.target.value })}
      />

      <input className="p-2 border rounded"
        placeholder="Amount"
        type="number"
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />

      <input className="p-2 border rounded"
        placeholder="Interest rate"
        type="number"
        onChange={(e) => setForm({ ...form, interestRate: e.target.value })}
      />

      <input className="p-2 border rounded"
        placeholder="Term months"
        type="number"
        onChange={(e) => setForm({ ...form, termMonths: e.target.value })}
      />

      <select
        className="p-2 border rounded"
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        <option>PERSONAL</option>
        <option>MORTGAGE</option>
        <option>AUTO</option>
        <option>STUDENT</option>
        <option>BUSINESS</option>
      </select>

      <textarea
        className="p-2 border rounded"
        placeholder="Notes"
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
      />

      <button className="bg-blue-600 text-white p-2 rounded">
        Create Credit
      </button>
    </form>
  );
}
