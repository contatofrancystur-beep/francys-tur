import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { linkWhatsAppComGclid, obterGclid } from './utils/gclidWhatsApp';

const CUPOM = '2027';
const ATRASO_MS = 7000; // espera 7s: abrir na hora pode ser tratado como intersticial invasivo no celular

const CupomPopup = () => {
  const [aberto, setAberto] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    obterGclid(); // garante que o gclid da URL seja salvo logo na chegada
    let visto = false;
    try { visto = sessionStorage.getItem('cupom_visto') === '1'; } catch (e) {}
    if (visto) return undefined;
    const t = setTimeout(() => setAberto(true), ATRASO_MS);
    return () => clearTimeout(t);
  }, []);

  const fechar = () => {
    setAberto(false);
    try { sessionStorage.setItem('cupom_visto', '1'); } catch (e) {}
  };

  if (!aberto || pathname.startsWith('/checkout')) return null;

  const mensagem = `Olá! Vim pelo site e quero usar o cupom ${CUPOM} (R$ 50 de desconto no Trem Maria Fumaça). Tenho interesse nos passeios da FrancysTur.`;

  return (
    <div className="cupom-overlay" role="dialog" aria-modal="true" aria-label="Cupom de desconto" onClick={fechar}>
      <div className="cupom-box" onClick={(e) => e.stopPropagation()}>
        <button className="cupom-close" onClick={fechar} aria-label="Fechar">×</button>
        <div className="cupom-selo">Cupom exclusivo</div>
        <h2 className="cupom-titulo">R$ 50 de desconto no Trem Maria Fumaça</h2>
        <p className="cupom-texto">Chame a gente no WhatsApp e informe o cupom. Válido somente para o passeio de Trem Maria Fumaça:</p>
        <div className="cupom-codigo">{CUPOM}</div>
        <a
          className="cupom-botao"
          href={linkWhatsAppComGclid(mensagem)}
          onClick={(e) => { e.currentTarget.href = linkWhatsAppComGclid(mensagem); fechar(); }}
          target="_blank"
          rel="noopener noreferrer"
        >
          Garantir meu desconto no WhatsApp
        </a>
        <button className="cupom-depois" onClick={fechar}>Agora não</button>
      </div>
    </div>
  );
};

export default CupomPopup;
