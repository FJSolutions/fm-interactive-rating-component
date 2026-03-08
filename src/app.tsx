import { createContext } from "preact";
import { RateUs } from "./components/rate-us.tsx";
import { ThankYou } from "./components/thank-you.tsx";
import { signal } from "@preact/signals";

function createAppState() {
  const rating = signal(0);
  const page = signal<"RateUs" | "ThankYou">("RateUs");

  return {rating, page};
}

const state = createAppState()
export const AppState = createContext(state);

export function App() {
  const Component = state.page.value === "RateUs" ? RateUs : ThankYou

  return (
    <AppState.Provider value={state}>
      <Component/>
    </AppState.Provider>
  )
}

