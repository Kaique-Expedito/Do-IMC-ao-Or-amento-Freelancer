import { useState } from "react";
import Button from "./Button";
import "./ImcCalc.css";

const OrcamentoCalc = ({ calcOrcamento }) => {
  const [valorHora, setValorHora] = useState("");
  const [horasProjeto, setHorasProjeto] = useState("");
  const [urgente, setUrgente] = useState(false);

  return (
    <div id="calc-container">
      <h2>Calculadora de Orçamento</h2>

      <form
        onSubmit={(e) =>
          calcOrcamento(
            e,
            valorHora,
            horasProjeto,
            urgente
          )
        }
      >
        <div className="form-control">
          <label>Valor da sua Hora (R$)</label>

          <input
            type="text"
            placeholder="Ex: 50"
            onChange={(e) =>
              setValorHora(e.target.value)
            }
          />
        </div>

        <div className="form-control">
          <label>
            Estimativa de Horas do Projeto
          </label>

          <input
            type="text"
            placeholder="Ex: 40"
            onChange={(e) =>
              setHorasProjeto(e.target.value)
            }
          />
        </div>

        <div className="checkbox-container">
          <label>Projeto urgente?</label>

          <input
            type="checkbox"
            onChange={(e) =>
              setUrgente(e.target.checked)
            }
          />
        </div>

        <Button text="Calcular" />
      </form>
    </div>
  );
};

export default OrcamentoCalc;