import "./App.css";

import OrcamentoCalc from "./components/OrcamentoCalc";
import { useState } from "react";
import OrcamentoTable from "./components/OrcamentoTable";

import { projetoData } from "./data/projetoData";

function App() {

  const [orcamento, setOrcamento] = useState("");
  const [info, setInfo] = useState("");
  const [infoClass, setInfoClass] = useState("");
  const [complexity, setComplexity] = useState("");

  const calcOrcamento = (
    e,
    valorHora,
    horasProjeto,
    urgente
  ) => {
    e.preventDefault();

    // Validação
    if (!valorHora || !horasProjeto) return;

    const valorHoraFloat = +valorHora.replace(",", ".");
    const horasProjetoFloat = +horasProjeto.replace(",", ".");

    let total =
      valorHoraFloat * horasProjetoFloat;

    // Desafio Extra
    if (urgente) {
      total = total * 1.2;
    }

    total = total.toFixed(2);

    setOrcamento(total);

    // Percorre as categorias
    projetoData.forEach((item) => {
      if (total >= item.min && total <= item.max) {
        setInfo(item.info);
        setInfoClass(item.infoClass);
        setComplexity(item.complexity);
      }
    });
  };

  const resetCalc = () => {
    setOrcamento("");
    setInfo("");
    setInfoClass("");
    setComplexity("");
  };

  return (
    <div className="container">

      {!orcamento ? (
        <OrcamentoCalc
          calcOrcamento={calcOrcamento}
        />
      ) : (
        <OrcamentoTable
          data={projetoData}
          orcamento={orcamento}
          info={info}
          infoClass={infoClass}
          complexity={complexity}
          resetCalc={resetCalc}
        />
      )}
    </div>
  );
}

export default App;