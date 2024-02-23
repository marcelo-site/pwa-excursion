import { ReactNode } from "react";

export default function ContainerForm({ children }: { children: ReactNode }) {
  return <div className="form_control">{children}</div>;
}
