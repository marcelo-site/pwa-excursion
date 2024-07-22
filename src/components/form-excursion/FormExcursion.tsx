import { useForm, SubmitHandler } from "react-hook-form";
import { schema, FieldType } from "./validation";
import { FaWhatsapp } from "react-icons/fa";
import { optSetor } from "./constants";
import { useContext } from "react";
import { yupResolver } from "@hookform/resolvers/yup";

import styles from "./FormExcursion.module.css";
import { ExcursionContext } from "../../contexts/ExcursionContext";

interface FormEcursionProps {
  handleEstep?: (n: number) => void;
  textBtn: string;
  data?: FieldType | undefined;
}

export function FormExcursion({
  handleEstep,
  textBtn,
  data,
}: FormEcursionProps) {
  const { handleExcursion } = useContext(ExcursionContext);

  const {
    watch,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FieldType>({
    resolver: yupResolver(schema),
    defaultValues: data,
  });

  const isModaCenter = watch("is_moda_center", true);
  const isPhoneWhatsapp = watch("is_phone_whatsapp", true);
  const isPhoneWhatsapp2 = watch("is_phone_2_whatsapp", false);

  const onSubmit: SubmitHandler<FieldType> = async (data) => {
    const value = {} as Record<string, string>;

    Object.entries(data).map((item: any) => {
      if (item[1] !== "") {
        value[item[0]] = item[1];
      }
      // eslint-disable-next-line array-callback-return
      return
    });
    handleExcursion(value as unknown as FieldType);
    if (handleEstep) handleEstep(2);
  };
  return (
    <form className={styles.container} onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="is_moda_center">Estaciona no Moda Center?</label>
      <input
        type="checkbox"
        checked={isModaCenter}
        id="is_moda_center"
        {...register("is_moda_center")}
      />
      <div
        className={styles.flex}
        style={{ display: `${!isModaCenter ? "none" : "block"}` }}
      >
        <div className={styles.flex}>
          <div className={`field ${errors.setor}`}>
            <label htmlFor="setor">Selecione um Setor</label>
            <select id="" {...register("setor")}>
              <option value="">------------</option>
              {optSetor.map((opt) => (
                <option value={opt.value} key={opt.value}>
                  {opt.text}
                </option>
              ))}
            </select>
            {errors.setor && <p>{errors.setor.message}</p>}
          </div>

          <div className={`field ${errors.vaga ? "error" : ""}`}>
            <label htmlFor="vaga">Vaga</label>
            <input type="number" id="vaga" {...register("vaga")} />
            {errors.vaga && <p>{errors.vaga.message}</p>}
          </div>
        </div>
      </div>
      <div style={{ display: `${isModaCenter ? "none" : "block"}` }}>
        {/* <div className={styles.grid}> */}
        <div className={`field ${errors.number ? "error" : ""}`}>
          <label htmlFor="number">Rua</label>
          <input type="text" id="number" {...register("number")} />
          {errors.number && <p>{errors.number.message}</p>}
          {/* </div> */}
        </div>
        <div className={styles.flex}>
          <div className="field">
            <label htmlFor="bairro">Bairro</label>
            <input type="text" id="bairro" {...register("bairro")} />
          </div>
          <div className="field">
            <label htmlFor="complement">Complemento</label>
            <input type="text" id="complement" {...register("complement")} />
          </div>
        </div>
      </div>
      <div className={`${styles.flex} ${styles.contact}`}>
        <div className={`field ${errors.phone ? "error" : ""}`}>
          <label htmlFor="phone">Telefone 1</label>
          <input type="text" id="phone" {...register("phone")} />
          {errors.phone && <p>{errors.phone.message}</p>}
        </div>
        <div className={styles.iconCheck}>
          <label htmlFor="is_phone_whatsapp">
            <FaWhatsapp />
            <input
              type="checkbox"
              id="is_phone_whatsapp"
              {...register("is_phone_whatsapp")}
              checked={isPhoneWhatsapp}
            />
            <span className={styles.checkmark}></span>
          </label>
        </div>
      </div>

      <div className={styles.flex}>
        <div className={`field ${errors.phone_2 ? "error" : ""}`}>
          <label htmlFor="phone_2">Telefone 2</label>
          <input type="text" id="phone_2" {...register("phone_2")} />
          {errors.phone_2 && <p>{errors.phone_2.message}</p>}
        </div>
        <div className={styles.iconCheck}>
          <label htmlFor="is_phone_2_whatsapp">
            {/* <span>É Whatsapp? </span> */}
            <FaWhatsapp />
            <input
              type="checkbox"
              id="is_phone_2_whatsapp"
              checked={isPhoneWhatsapp2}
              {...register("is_phone_2_whatsapp")}
            />
            <span className={styles.checkmark}></span>
          </label>
        </div>
      </div>
      <div>
        <input type="submit" className="button" value={textBtn} />
      </div>
    </form>
  );
}
