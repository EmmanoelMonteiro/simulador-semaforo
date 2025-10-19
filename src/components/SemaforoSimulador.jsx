import { useState } from 'react';


// 1. Componente da Luz Individual
// Ele recebe a cor e se deve estar "aceso" como props.
const SemaforoLuz = ({ cor, aceso }) => {

    const estiloLuz = {
        width: '100px',
        height: '100px',
        borderRadius: '50%',
        margin: '10px 0',
        // Se a luz estiver acesa (aceso é true), usa a cor. Senão, usa cinza escuro.
        backgroundColor: aceso ? cor : '#333',
        boxShadow: aceso ? `0 0 20px ${cor}, 0 0 30px ${cor}` : 'none', // Efeito de brilho
        transition: 'background-color 0.3s, box-shadow 0.3s',
    };

    return <div style={estiloLuz}></div>;

};

// 2. Componente Principal do Simulador
const SemaforoSimulador = () => {
  // *** AQUI ESTÁ O USO DO ESTADO ***
  // Declaração de estado: 'corAtual' armazena o valor, 'setCorAtual' é a função para mudá-lo.
  // O valor inicial é 'vermelho'.
  const [corAtual, setCorAtual] = useState('vermelho');

  // Funções de Ação (Handlers dos Botões)
  const irParaVermelho = () => {
    // A função de estado RE-RENDERIZA o componente.
    setCorAtual('vermelho');
    console.log('Sinal em Vermelho');
  };

  const irParaAmarelo = () => {
    setCorAtual('amarelo');
    console.log('Sinal em Amarelo');
  };

  const irParaVerde = () => {
    setCorAtual('verde');
    console.log('Sinal em Verde');
  };

  // Funções para a lógica de um único botão de "Avançar" (BÔNUS DIDÁTICO)
  const avancarSinal = () => {
    switch (corAtual) {
      case 'vermelho':
        setCorAtual('verde');
        break;
      case 'verde':
        setCorAtual('amarelo');
        break;
      case 'amarelo':
        setCorAtual('vermelho');
        break;
      default:
        setCorAtual('vermelho');
    }
  };

  // Estilo do corpo do semáforo
  const estiloSemaforo = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#111',
    padding: '20px',
    borderRadius: '10px',
    width: 'fit-content',
    margin: '20px auto',
  };

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Simulador de Semáforo (Controle de Estado com useState)</h1>

      <div style={estiloSemaforo}>
        {/* Passando o estado para o componente 'SemaforoLuz' via prop 'aceso' */}
        <SemaforoLuz cor="red" aceso={corAtual === 'vermelho'} />
        <SemaforoLuz cor="yellow" aceso={corAtual === 'amarelo'} />
        <SemaforoLuz cor="lime" aceso={corAtual === 'verde'} />
      </div>

      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <h2>Cor Atual: {corAtual.toUpperCase()}</h2>

        {/* Botões que acionam a mudança de estado */}
        <button onClick={irParaVermelho} style={{ margin: '5px', padding: '10px', backgroundColor: 'red', color: 'white', border: 'none' }}>
          VERMELHO
        </button>
        <button onClick={irParaAmarelo} style={{ margin: '5px', padding: '10px', backgroundColor: 'yellow', border: 'none' }}>
          AMARELO
        </button>
        <button onClick={irParaVerde} style={{ margin: '5px', padding: '10px', backgroundColor: 'green', color: 'white', border: 'none' }}>
          VERDE
        </button>


        {/* Bônus didático: Demonstrar a lógica de transição no código */}
        <button onClick={avancarSinal} style={{ margin: '5px', padding: '10px', backgroundColor: 'blue', color: 'white', border: 'none' }}>
          Avançar Sinal
        </button>
      </div>
    </div>
  );
};

export default SemaforoSimulador;