// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

import { useEffect, useState } from "react";

export default function App() {
  const [amount, setAmount] = useState("1");
  const [changeFrom, setChangeFrom] = useState("EUR");
  const [changeTo, setChangeTo] = useState("USD");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState();

  useEffect(() => {
    async function fetchChange() {
      setIsLoading(true);
      const response = await fetch(
        `https://api.frankfurter.app/latest?amount=${Number(
          amount
        )}&from=${changeFrom}&to=${changeTo}`
      );

      const data = await response.json();
      setResult(data.rates[changeTo]);
      setIsLoading(false);
    }
    if (changeFrom === changeTo) {
      return setResult(amount);
    }
    fetchChange();
  }, [amount, changeFrom, changeTo]);
  return (
    <div>
      <input
        type="text"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        disabled={isLoading}
      />
      <select
        value={changeFrom}
        onChange={(e) => setChangeFrom(e.target.value)}
        disabled={isLoading}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <select
        value={changeTo}
        onChange={(e) => setChangeTo(e.target.value)}
        disabled={isLoading}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <p>{result && amount ? `${result} ${changeTo}` : "OUTPUT"}</p>
    </div>
  );
}
