import { ReactNode } from "react";
import "./offline.css";

interface OfflineProps {
  children: ReactNode;
}

export default function Offline({ children }: OfflineProps) {
  return (
    <>
      <div className="offline" />
      {children}
    </>
  );
}
