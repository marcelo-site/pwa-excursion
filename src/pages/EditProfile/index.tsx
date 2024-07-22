import { useContext, useEffect, useState } from "react";

import { FormExcursion } from "../../components/form-excursion/FormExcursion";
import { AuthContext } from "../../contexts/AuthContexts";
import { FieldType } from "../../components/form-excursion/validation";
import { ExcursionToForm } from "../../utils/normalize";
import { useExcursion } from "../../hooks/useExcursion";

const api = process.env.REACT_APP_API;

export const EditProfile = () => {
  const { excursion, handleExcursion, excursionData } =
    useExcursion();
  const { user } = useContext(AuthContext);

  const [defaultValue, setDefaultValue] = useState<FieldType | undefined>();

  useEffect(() => {
    if (excursionData.length > 0) {
      const data = excursionData.filter((item) => item.name === user?.name)[0];
      if (data) {
        setDefaultValue(() => ExcursionToForm(data));
      }
    }
  }, [excursionData, user?.name]);

  useEffect(() => {
    if (Object.entries(excursion).length > 0 && user) {
      (async () => {
        const res = await fetch(`${api}/edit-profile/${user.name}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user?.token}`,
          },
          body: JSON.stringify(excursion),
        });

        if (!res) return;

        const json = await res.json();

        if (json) handleExcursion(json.data);
      })();
    }
  }, [excursion, handleExcursion, user]);

  return (
    <div className="form_control">
      {defaultValue && <FormExcursion textBtn="Editar" data={defaultValue} />}
    </div>
  );
};
