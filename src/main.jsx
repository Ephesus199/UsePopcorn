import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import StarRating from "./StarRating";
import { Test } from "./StarRating";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    {/*     <StarRating maxRating={5} />
    <StarRating maxRating={10} defaultRating={4} />
    <StarRating
      color="red"
      size="24"
      messages={["Terrible", "Bad", "Okay", "Good", "Amazing"]}
      maxRating={5}
    />
    <Test /> */}
  </StrictMode>
);
