//import styles from '@/styles/ContainerForm.module.css'

import { ChangeEvent, ReactNode } from "react";

interface ContainerFormProps {
  children: ReactNode;
  handleSubmit: (data: ChangeEvent<HTMLFormElement>) => void;
  texBtn: string;
}

export function ContainerForm({
  children,
  handleSubmit,
  texBtn,
}: ContainerFormProps) {
  return (
    <div className="form_control">
      <form onSubmit={handleSubmit}>
        {children}
        <input className="button" type="submit" value={texBtn} />
      </form>
    </div>
  );
}
