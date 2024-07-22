import { useEffect, useState } from "react";
import { CityTypeOption } from "../../../utils/handleCitys";
import styles from "./comboBox.module.css";
import Input from "../Input";

interface ComboBoxProps {
  value: CityTypeOption[];
  handleValue: (data: string) => void;
  input?: string;
  label: string;
}

export const Combobox = ({
  value,
  handleValue,
  input,
  label,
}: ComboBoxProps) => {
  const [filter, setFilter] = useState([] as CityTypeOption[]);
  const [open, setOpen] = useState(true);
  const [inputvalue, setInput] = useState<string>(input || "");

  useEffect(() => {
    if (inputvalue.length > 3 || filter.length > 0) {
      setFilter(() =>
        value.filter((el) => {
          return el.value
            .toLocaleLowerCase()
            .includes(inputvalue.toLowerCase());
        })
      );

      if (filter.length === 1) {
        const test = filter[0].value.toLowerCase() === inputvalue.toLowerCase();
        if (test) setOpen(false);
      }

      if (inputvalue.length === 4) setOpen(true);
    }
  }, [filter, inputvalue, value]);

  return (
    <div className={styles.container}>
      <Input
        handleChange={(e) => {
          handleValue(e.target.value);
          setInput(e.target.value);
        }}
        value={inputvalue}
        name=""
        label={label}
      />
      {open && filter.length > 0 && (
        <div className={styles.containerList}>
          <div className={styles.dropDow}>
            {filter.map((el) => (
              <div
                key={el.text + "city"}
                onClick={() => {
                  handleValue(el.value);
                  setInput(el.text);
                  setOpen(false);
                }}
              >
                {el.text}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
