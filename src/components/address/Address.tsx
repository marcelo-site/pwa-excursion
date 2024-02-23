import styles from "./Address.module.css";

interface AddressProps {
  is_moda_center: boolean;

  address: {
    setor?: string;
    vaga?: string;
    road?: string;
    number?: string;
    bairro?: string;
    complement?: string;
  };
}

export default function Address({ address, is_moda_center }: AddressProps) {
  return (
    <div className={styles.address}>
      {is_moda_center ? (
        <>
          <span className="b-500">Coleta no Moda Center:</span>
          <div>
            <div>
              <span className="b-500">Setor: </span>
              {address.setor},
            </div>
            <div>
              <span className="b-500">Vaga: </span>
              {address.vaga}
            </div>
          </div>
        </>
      ) : (
        <>
          <span className="b-500">Coleta em Santa Cruz:</span>
          <div>
            <div>
              <span className="b-500">Rua: </span> {address.road},{" "}
              <div>
                <span className="b-500"> Nº: </span>
                {address.number},
              </div>
            </div>

            <div>
              <span className="b-500"> Bairro: </span>
              {address.bairro}
            </div>
          </div>
          {!!address.complement && (
            <div>
              <span className="b-500">Complemento: </span>
              {address.complement}
            </div>
          )}
        </>
      )}
    </div>
  );
}
