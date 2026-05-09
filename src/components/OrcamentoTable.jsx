import Button from "./Button";
import "./ImcTable.css";

const OrcamentoTable = ({
  data,
  orcamento,
  info,
  infoClass,
  complexity,
  resetCalc,
}) => {
  return (
    <div id="result-container">

      <p id="imc-number">
        Valor Total:
        <span className={infoClass}>
          {" "}
          R$ {orcamento}
        </span>
      </p>

      <p id="imc-info">
        Categoria:
        <span className={infoClass}>
          {" "}
          {info}
        </span>
      </p>

      <p id="imc-info">
        Complexidade:
        <span className={infoClass}>
          {" "}
          {complexity}
        </span>
      </p>

      <h3>Confira as categorias</h3>

      <div className="imc-table">

        <div className="table-header">
          <h4>Faixa</h4>
          <h4>Categoria</h4>
          <h4>Complexidade</h4>
        </div>

        {data.map((item) => (
          <div className="table-data">

            <p>
              R$ {item.min} até R$ {item.max}
            </p>

            <p>{item.info}</p>

            <p>{item.complexity}</p>
          </div>
        ))}
      </div>

      <Button
        id="back-btn"
        text="Calcular Novamente"
        action={resetCalc}
      />
    </div>
  );
};

export default OrcamentoTable;