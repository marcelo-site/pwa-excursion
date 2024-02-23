import styles from "./Input.module.css";

interface InputProps {
  handleChange: (evt: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  type?: string;
  value: string | number;
  name?: string;
  placeholder?: string;
  required?: boolean;
  icon?: React.ReactNode;
}

export default function Input({
  label,
  type,
  value,
  icon,
  name,
  placeholder,
  required,
  handleChange,
}: InputProps) {
  return (
    <div className={styles.container}>
      <label htmlFor={label}>{label}</label>
      <div>
        {icon && <div>{icon}</div>}
        <input
          name={name || ""}
          type={type || "text"}
          onChange={handleChange}
          value={value}
          placeholder={placeholder || ""}
          required={required || false}
        />
      </div>
    </div>
  );
}
