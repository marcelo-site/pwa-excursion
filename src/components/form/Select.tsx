import styles from "./Select.module.css";

interface SelectProps {
  label?: string;
  handleChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string | number; text: string }[];
  value?: string;
  textSelect?: string;
  name: string;
  selected?: string;
}

export default function Select({
  name,
  label,
  handleChange,
  value,
  options,
  textSelect,
}: SelectProps) {
  return (
    <div className={styles.container}>
      {label && <label htmlFor={name}>{label}</label>}
      <select
        name={name}
        id={name}
        onChange={handleChange}
        defaultValue={value || "0"}
      >
        {textSelect && <option value="0">{textSelect}</option>}
        {options.map((el: { value: string | number; text: string }) => (
          <option value={el.value} key={el.text + el.value}>
            {el.text}
          </option>
        ))}
      </select>
    </div>
  );
}
