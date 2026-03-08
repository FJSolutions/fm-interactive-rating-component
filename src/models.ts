import { useContext } from "preact/hooks";
import { AppState } from "./app.tsx";

export const useAppState = () => useContext(AppState);
