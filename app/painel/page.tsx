
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Lightbulb,
  DoorOpen,
  DoorClosed,
  ArrowLeft,
  Usb,
  RefreshCw,
  Power,
} from "lucide-react";

const API = "http://localhost:5000";

type PortaSerial = {
  port: string;
  description: string;
};

export default function Painel() {
  const [portas, setPortas] = useState<PortaSerial[]>([]);
  const [portaSelecionada, setPortaSelecionada] = useState("");
  const [conectado, setConectado] = useState(false);

  const [luzLigada, setLuzLigada] = useState(false);
  const [portaAberta, setPortaAberta] = useState(false);

  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState(
    "Conecte o Arduino para começar."
  );

  useEffect(() => {
    carregarPortas();
    verificarConexao();
  }, []);

  async function carregarPortas() {
    try {
      const resposta = await fetch(`${API}/ports`);
      const dados = await resposta.json();

      setPortas(dados);

      if (dados.length > 0) {
        setPortaSelecionada((atual: string) => {
          if (dados.some((p: PortaSerial) => p.port === atual)) {
            return atual;
          }

          return dados[0].port;
        });
      }
    } catch {
      setMensagem("Não foi possível acessar o servidor Python.");
    }
  }

  async function verificarConexao() {
    try {
      const resposta = await fetch(`${API}/status`);
      const dados = await resposta.json();

      setConectado(dados.connected);
    } catch {
      setConectado(false);
    }
  }

  async function conectarArduino() {
    if (!portaSelecionada) {
      setMensagem("Selecione uma porta USB.");
      return;
    }

    setCarregando(true);

    try {
      const resposta = await fetch(`${API}/connect`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          port: portaSelecionada,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok || !dados.success) {
        throw new Error(dados.message || "Falha na conexão.");
      }

      setConectado(true);
      setMensagem("Arduino conectado com sucesso!");
    } catch (erro) {
      setConectado(false);
      setMensagem(
        erro instanceof Error
          ? erro.message
          : "Erro ao conectar o Arduino."
      );
    } finally {
      setCarregando(false);
    }
  }

  async function enviarComando(comando: string) {
    if (!conectado || carregando) return;

    setCarregando(true);
    setMensagem("Enviando comando...");

    try {
      const resposta = await fetch(`${API}/command`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ command: comando }),
      });

      const dados = await resposta.json();

      if (!resposta.ok || !dados.success) {
        throw new Error(dados.message || "Erro ao enviar comando.");
      }

      if (comando === "LIGHT_ON") setLuzLigada(true);
      if (comando === "LIGHT_OFF") setLuzLigada(false);
      if (comando === "DOOR_OPEN") setPortaAberta(true);
      if (comando === "DOOR_CLOSE") setPortaAberta(false);

      setMensagem(dados.message);
    } catch (erro) {
      setMensagem(
        erro instanceof Error
          ? erro.message
          : "Não foi possível enviar o comando."
      );

      await verificarConexao();
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="painel-page">

      <header className="painel-header">
        <Link href="/" className="voltar">
          <ArrowLeft size={19} />
          Voltar ao início
        </Link>

        <div className="painel-logo">
          <span>⌂</span> Smart Home
        </div>

        <span className="painel-identificacao">
          Painel de controle
        </span>
      </header>

      <section className="painel-conteudo">

        <div className="painel-titulo">
          <span className="painel-etiqueta">
            AUTOMAÇÃO RESIDENCIAL
          </span>

          <h1>Painel de controle</h1>

          <p>
            Controle os dispositivos da sua casa inteligente
            através desta página.
          </p>
        </div>

        <div className="conexao-card">

          <div className="conexao-informacao">
            <div className="conexao-icone">
              <Usb size={25} />
            </div>

            <div>
              <h3>Conexão com Arduino</h3>

              <p>
                {conectado
                  ? "Arduino conectado ao computador."
                  : "Arduino ainda não conectado."}
              </p>
            </div>
          </div>

          <div className="conexao-controles">
            <select
              value={portaSelecionada}
              onChange={(e) => setPortaSelecionada(e.target.value)}
              disabled={conectado || carregando}
            >
              <option value="">Selecione a porta USB</option>

              {portas.map((porta) => (
                <option key={porta.port} value={porta.port}>
                  {porta.port} - {porta.description}
                </option>
              ))}
            </select>

            <button
              className="atualizar-portas"
              onClick={carregarPortas}
              disabled={carregando}
              title="Atualizar portas"
            >
              <RefreshCw size={18} />
            </button>

            <button
              className="botao-conectar"
              onClick={conectarArduino}
              disabled={carregando || conectado || !portaSelecionada}
            >
              {conectado
                ? "Conectado"
                : carregando
                  ? "Conectando..."
                  : "Conectar Arduino"}
            </button>
          </div>

          <div className="conexao-status">
            <span
              className={`status-indicador ${
                conectado ? "online" : "offline"
              }`}
            />

            {conectado ? "Conectado" : "Desconectado"}
          </div>

        </div>

        <div className="dispositivos">

          <article className="dispositivo-card">

            <div className="dispositivo-topo">
              <div className="dispositivo-icone">
                <Lightbulb size={30} />
              </div>

              <span className={luzLigada ? "ativo" : "inativo"}>
                {luzLigada ? "Ligada" : "Desligada"}
              </span>
            </div>

            <h2>Iluminação</h2>

            <p>
              Controle o acionamento da iluminação da
              casa inteligente.
            </p>

            <button
              className={`botao-dispositivo ${
                luzLigada ? "desligar" : ""
              }`}
              disabled={!conectado || carregando}
              onClick={() =>
                enviarComando(
                  luzLigada ? "LIGHT_OFF" : "LIGHT_ON"
                )
              }
            >
              <Power size={18} />
              {luzLigada ? "Apagar luz" : "Acender luz"}
            </button>

          </article>

          <article className="dispositivo-card">

            <div className="dispositivo-topo">
              <div className="dispositivo-icone">
                {portaAberta ? (
                  <DoorOpen size={30} />
                ) : (
                  <DoorClosed size={30} />
                )}
              </div>

              <span className={portaAberta ? "ativo" : "inativo"}>
                {portaAberta ? "Aberta" : "Fechada"}
              </span>
            </div>

            <h2>Porta</h2>

            <p>
              Controle a abertura e o fechamento da
              porta do protótipo.
            </p>

            <button
              className={`botao-dispositivo ${
                portaAberta ? "desligar" : ""
              }`}
              disabled={!conectado || carregando}
              onClick={() =>
                enviarComando(
                  portaAberta ? "DOOR_CLOSE" : "DOOR_OPEN"
                )
              }
            >
              {portaAberta ? (
                <DoorClosed size={18} />
              ) : (
                <DoorOpen size={18} />
              )}

              {portaAberta ? "Fechar porta" : "Abrir porta"}
            </button>

          </article>

        </div>

        <div className="mensagem-painel">
          <span>ℹ</span>
          {mensagem}
        </div>

        <p className="aviso-painel">
          Os controles ficam disponíveis somente quando
          o Arduino está conectado ao computador.
          Os estados exibidos representam os últimos
          comandos enviados, não uma confirmação física
          dos dispositivos.
        </p>

      </section>

      <footer className="painel-footer">
        Casa Inteligente | Automação com Arduino
      </footer>

    </main>
  );
}
