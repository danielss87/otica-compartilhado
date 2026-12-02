var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// js/landing-pages/src/config.js
var padrao = {
  // Base da API, JÁ com o "/api" (ex: "https://backend.onrender.com/api").
  apiUrl: "",
  // Headers de auth do painel (ex: () => ({ Authorization: `Bearer ${token}` })).
  getHeaders: () => ({}),
  // fetch usado nas chamadas autenticadas (ex: um fetch com retry de cold start).
  fetch: (...args) => fetch(...args),
  // Rota do painel (listagem; o editor é `${rotaPainel}/:id`) e prefixo da rota pública.
  rotaPainel: "/marketing/landing-pages",
  rotaPublica: "/lp",
  // Campo de telefone do formulário de lead ({ value, onChange, placeholder }).
  // Sem isso, usa um <input type="tel"> simples.
  TelefoneInput: null,
  // Avatar de quem criou a página ({ nome, fotoUrl, size }). Sem isso, iniciais.
  Avatar: null,
  // Título da aba na página pública quando a LP não tem meta_titulo nem nome.
  tituloPadrao: "",
  // Domínio próprio: passo a passo de DNS/hospedagem mostrado em Configurações → Domínio
  // próprio (texto; quebras de linha são respeitadas). Depende de onde cada app hospeda o front.
  instrucoesDominio: "",
  // Código invisível no texto do WhatsApp (v0.21.0): { url } do endpoint do app que registra o clique
  // (recebe JSON como text/plain: codigo, pagina_url, mensagem, gclid, utm_*...). Vazio = desligado.
  rastreioWhatsApp: null
};
var config = { ...padrao };
function configurarLandingPages(opcoes = {}) {
  config = { ...padrao, ...opcoes };
}
function getConfig() {
  return config;
}

// js/landing-pages/src/templates.jsx
import { useState as useState3, useEffect as useEffect4 } from "react";
import { Image as ImageIcon2, MessageCircle, Gem, Footprints, RotateCcw, Star as Star2, Quote } from "lucide-react";

// js/landing-pages/src/templateLeader.jsx
import { useEffect as useEffect3, useRef as useRef2, useState as useState2 } from "react";
import {
  Image as ImageIcon,
  Eye,
  Sun,
  CircleDot,
  Zap,
  User,
  Glasses,
  Wrench,
  CircleCheck,
  MapPin,
  Plus,
  Star,
  Car,
  Navigation,
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

// js/landing-pages/src/fontes.js
import { useEffect } from "react";
var FONTES_MARCA = ["Open Sans", "Inter", "Poppins", "Montserrat", "Nunito", "Raleway"];
var href = (fonte) => `https://fonts.googleapis.com/css2?family=${fonte.replace(/ /g, "+")}:wght@400;500;700;800&display=swap`;
function estiloFonte(fonte) {
  return FONTES_MARCA.includes(fonte) ? { "--olp-fonte": `'${fonte}'` } : void 0;
}
function useFonteDaMarca(fonte) {
  useEffect(() => {
    if (!FONTES_MARCA.includes(fonte)) return;
    const url = href(fonte);
    if (document.querySelector(`link[href="${url}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    document.head.appendChild(link);
  }, [fonte]);
}

// js/landing-pages/src/Moldura.jsx
import { useRef } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var WHATSAPP_PATH = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";
function IconeWhatsApp({ className = "w-7 h-7" }) {
  return /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", className, fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: WHATSAPP_PATH }) });
}
function linkWhatsApp(numero, mensagem) {
  return `https://wa.me/${numero}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ""}`;
}
var ESTILO_PULSO = `
@keyframes otica-lp-pulso {
  0% { transform: scale(1); opacity: .55; }
  70% { transform: scale(2.1); opacity: 0; }
  100% { transform: scale(2.1); opacity: 0; }
}
.otica-lp-pulso { animation: otica-lp-pulso 2.2s ease-out infinite; }
@media (prefers-reduced-motion: reduce) { .otica-lp-pulso { animation: none; opacity: 0; } }
`;
var COR_NOTIFICACAO = "#FF4B2B";
var ESTILO_MENU = `
.otica-lp-menu[data-modo="container"] { container: otica-lp-menu / inline-size; }
.otica-lp-menu-int { box-sizing: border-box; width: 100%; max-width: 1180px; margin: 0 auto; min-height: 64px; padding: 12px 20px;
  display: flex; align-items: center; justify-content: center; gap: 16px; }
.otica-lp-menu-cta { display: none; flex-shrink: 0; white-space: nowrap; }
@media (min-width: 640px) {
  .otica-lp-menu[data-modo="janela"] .otica-lp-menu-int { justify-content: space-between; padding: 12px 32px; }
  .otica-lp-menu[data-modo="janela"] .otica-lp-menu-cta { display: inline-flex; }
}
@container otica-lp-menu (min-width: 640px) {
  .otica-lp-menu-int { justify-content: space-between; padding: 12px 32px; }
  .otica-lp-menu-cta { display: inline-flex; }
}
`;
var ESTILO_TILT = `
@keyframes otica-lp-tilt {
  0%, 82%, 100% { transform: rotate(0deg) scale(1); }
  85% { transform: rotate(-4deg) scale(1.04); }
  88% { transform: rotate(4deg) scale(1.04); }
  91% { transform: rotate(-3deg) scale(1.03); }
  94% { transform: rotate(2deg) scale(1.02); }
  97% { transform: rotate(0deg) scale(1); }
}
.otica-lp-tilt { animation: otica-lp-tilt 4s ease-in-out 1.5s infinite; }
.otica-lp-tilt:hover { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .otica-lp-tilt { animation: none; } }
`;
function BolinhaNotificacao() {
  return /* @__PURE__ */ jsxs("span", { className: "absolute -top-0.5 -right-0.5 flex h-5 w-5", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx("style", { children: ESTILO_PULSO }),
    /* @__PURE__ */ jsx("span", { className: "otica-lp-pulso absolute inline-flex h-full w-full rounded-full", style: { background: COR_NOTIFICACAO } }),
    /* @__PURE__ */ jsx(
      "span",
      {
        className: "relative inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold leading-none text-white ring-2 ring-white",
        style: { background: COR_NOTIFICACAO },
        children: "1"
      }
    )
  ] });
}
function BotaoWhatsApp({ href: href2, notificacao }) {
  return /* @__PURE__ */ jsxs(
    "a",
    {
      href: href2,
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": "Falar no WhatsApp",
      title: "Falar no WhatsApp",
      className: "relative flex items-center justify-center w-14 h-14 rounded-full text-white shadow-lg transition-transform hover:scale-105",
      style: { background: "#25D366" },
      children: [
        /* @__PURE__ */ jsx(IconeWhatsApp, {}),
        notificacao && /* @__PURE__ */ jsx(BolinhaNotificacao, {})
      ]
    }
  );
}
function ancestralRolavel(el) {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const { overflowY } = getComputedStyle(p);
    if ((overflowY === "auto" || overflowY === "scroll") && p.scrollHeight > p.clientHeight) return p;
  }
  return null;
}
function rolarSuaveAte(el, { duracao = 900, folga = 16 } = {}) {
  if (!el) return;
  const caixa = ancestralRolavel(el);
  const inicio = caixa ? caixa.scrollTop : window.scrollY;
  const topoRelativo = caixa ? el.getBoundingClientRect().top - caixa.getBoundingClientRect().top : el.getBoundingClientRect().top;
  const maximo = caixa ? caixa.scrollHeight - caixa.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
  const destino = Math.max(0, Math.min(maximo, inicio + topoRelativo - folga));
  const rolar = (y) => caixa ? caixa.scrollTop = y : window.scrollTo(0, y);
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return rolar(destino);
  const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const t0 = performance.now();
  const passo = (agora) => {
    const t = Math.min(1, (agora - t0) / duracao);
    rolar(inicio + (destino - inicio) * easeInOutCubic(t));
    if (t < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}
function corDoCta(menu, coresPagina) {
  if (menu.cta_cor === "principal" && coresPagina?.principal) return coresPagina.principal;
  if (menu.cta_cor === "destaque" && coresPagina?.destaque) return coresPagina.destaque;
  return menu.cta_destino === "whatsapp" ? "#25D366" : "#111827";
}
function MenuTopo({ logo, menu, whatsapp, mensagemWhatsApp, coresPagina, onIrParaContato, refMenu, porContainer, ctaTextoPagina }) {
  const vaiProContato = menu.cta_destino === "contato";
  const ctaUrl = vaiProContato ? "#contato" : menu.cta_destino === "whatsapp" && whatsapp?.numero ? linkWhatsApp(whatsapp.numero, mensagemWhatsApp) : menu.cta_url;
  const ctaTexto = typeof ctaTextoPagina === "string" && ctaTextoPagina.trim() || menu.cta_texto;
  const cta = ctaTexto && ctaUrl;
  const ehWhatsapp = menu.cta_destino === "whatsapp";
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: refMenu,
      "data-modo": porContainer ? "container" : "janela",
      className: `otica-lp-menu bg-white border-b border-gray-100 ${menu.fixo ? "sticky top-0 z-40" : ""}`,
      children: [
        /* @__PURE__ */ jsx("style", { children: ESTILO_MENU }),
        /* @__PURE__ */ jsxs("header", { className: "otica-lp-menu-int", children: [
          logo ? /* @__PURE__ */ jsx("img", { src: logo, alt: "Logo", className: "h-10 sm:h-11 w-auto max-w-[200px] object-contain" }) : /* @__PURE__ */ jsx("span", {}),
          cta && /* @__PURE__ */ jsxs(
            "a",
            {
              href: ctaUrl,
              ...vaiProContato ? { onClick: (e) => {
                e.preventDefault();
                onIrParaContato();
              } } : { target: "_blank", rel: "noopener noreferrer" },
              className: `otica-lp-menu-cta items-center gap-2 rounded-lg px-5 py-2.5 text-base font-semibold text-white transition-opacity hover:opacity-90 ${menu.cta_tilt ? "otica-lp-tilt" : ""}`,
              style: { background: corDoCta(menu, coresPagina) },
              children: [
                menu.cta_tilt && /* @__PURE__ */ jsx("style", { children: ESTILO_TILT }),
                ehWhatsapp && /* @__PURE__ */ jsx(IconeWhatsApp, { className: "w-5 h-5" }),
                ctaTexto
              ]
            }
          )
        ] })
      ]
    }
  );
}
function MolduraLandingPage({ configuracoes, preview = false, secaoContato = null, coresPagina = null, mensagemPagina = "", porContainer = false, ctaTextoPagina = "", children }) {
  useFonteDaMarca(configuracoes?.marca?.fonte);
  const raiz = useRef(null);
  const refMenu = useRef(null);
  const logo = configuracoes?.marca?.logo_url;
  const w = configuracoes?.whatsapp;
  const mensagem = w?.mensagem_da_pagina && mensagemPagina?.trim() || w?.mensagem;
  const wpp = w?.ativo && w?.numero ? linkWhatsApp(w.numero, mensagem) : null;
  const menu = configuracoes?.menu;
  const notificacao = w?.notificacao !== false;
  return /* @__PURE__ */ jsxs("div", { ref: raiz, className: "bg-white", style: estiloFonte(configuracoes?.marca?.fonte), children: [
    menu?.ativo && /* @__PURE__ */ jsx(
      MenuTopo,
      {
        logo,
        menu,
        whatsapp: w,
        mensagemWhatsApp: mensagem,
        coresPagina,
        refMenu,
        porContainer,
        ctaTextoPagina,
        onIrParaContato: () => rolarSuaveAte(
          raiz.current?.querySelector(`[data-secao="${secaoContato}"]`) || raiz.current?.querySelector("form"),
          { folga: 16 + (menu.fixo ? refMenu.current?.offsetHeight || 0 : 0) }
        )
      }
    ),
    !menu?.ativo && logo && /* @__PURE__ */ jsx("header", { className: "bg-white border-b border-gray-100 px-5 py-3 flex items-center justify-center", children: /* @__PURE__ */ jsx("img", { src: logo, alt: "Logo", className: "h-10 sm:h-12 w-auto max-w-[220px] object-contain" }) }),
    children,
    wpp && (preview ? /* @__PURE__ */ jsx("div", { className: "sticky bottom-0 h-0", children: /* @__PURE__ */ jsx("div", { className: "absolute bottom-5 right-5", children: /* @__PURE__ */ jsx(BotaoWhatsApp, { href: wpp, notificacao }) }) }) : /* @__PURE__ */ jsx("div", { className: "fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50", children: /* @__PURE__ */ jsx(BotaoWhatsApp, { href: wpp, notificacao }) }))
  ] });
}

// js/landing-pages/src/avaliacoesGoogle.jsx
import { useEffect as useEffect2, useState } from "react";

// js/landing-pages/src/api.js
var api_exports = {};
__export(api_exports, {
  atualizarLandingPage: () => atualizarLandingPage,
  buscarAvaliacoesGoogle: () => buscarAvaliacoesGoogle,
  buscarLandingPagePublica: () => buscarLandingPagePublica,
  buscarPaginaInicialPublica: () => buscarPaginaInicialPublica,
  criarEmpresa: () => criarEmpresa,
  criarLandingPage: () => criarLandingPage,
  deletarLandingPage: () => deletarLandingPage,
  duplicarLandingPage: () => duplicarLandingPage,
  enviarLeadLandingPage: () => enviarLeadLandingPage,
  listarEmpresas: () => listarEmpresas,
  listarLandingPages: () => listarLandingPages,
  listarLeadsLandingPage: () => listarLeadsLandingPage,
  listarTemplates: () => listarTemplates,
  obterConfiguracoes: () => obterConfiguracoes,
  obterLandingPage: () => obterLandingPage,
  pausarLandingPage: () => pausarLandingPage,
  publicarLandingPage: () => publicarLandingPage,
  registrarCliqueWhatsApp: () => registrarCliqueWhatsApp,
  registrarVisualizacao: () => registrarVisualizacao,
  salvarConfiguracoes: () => salvarConfiguracoes,
  testarAvaliacoesGoogle: () => testarAvaliacoesGoogle,
  uploadImagemLandingPage: () => uploadImagemLandingPage
});
function base() {
  return `${getConfig().apiUrl.replace(/\/$/, "")}/landing-pages`;
}
function headers(extra = {}) {
  return { ...getConfig().getHeaders(), ...extra };
}
function req(url, opcoes = {}) {
  return getConfig().fetch(url, opcoes);
}
async function handle(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail || "Erro na requisi\xE7\xE3o");
  }
  if (res.status === 204) return null;
  return res.json();
}
async function listarTemplates() {
  return handle(await req(`${base()}/templates`, { headers: headers() }));
}
async function listarLandingPages() {
  return handle(await req(base(), { headers: headers() }));
}
async function obterLandingPage(id) {
  return handle(await req(`${base()}/${id}`, { headers: headers() }));
}
async function criarLandingPage(payload) {
  return handle(await req(base(), {
    method: "POST",
    headers: headers({ "Content-Type": "application/json" }),
    body: JSON.stringify(payload)
  }));
}
async function atualizarLandingPage(id, payload) {
  return handle(await req(`${base()}/${id}`, {
    method: "PUT",
    headers: headers({ "Content-Type": "application/json" }),
    body: JSON.stringify(payload)
  }));
}
async function publicarLandingPage(id) {
  return handle(await req(`${base()}/${id}/publicar`, { method: "POST", headers: headers() }));
}
async function pausarLandingPage(id) {
  return handle(await req(`${base()}/${id}/pausar`, { method: "POST", headers: headers() }));
}
async function duplicarLandingPage(id) {
  return handle(await req(`${base()}/${id}/duplicar`, { method: "POST", headers: headers() }));
}
async function deletarLandingPage(id) {
  return handle(await req(`${base()}/${id}`, { method: "DELETE", headers: headers() }));
}
async function listarLeadsLandingPage(id) {
  return handle(await req(`${base()}/${id}/leads`, { headers: headers() }));
}
async function uploadImagemLandingPage(file) {
  const formData = new FormData();
  formData.append("imagem", file);
  return handle(await req(`${base()}/upload-imagem`, {
    method: "POST",
    headers: headers(),
    body: formData
  }));
}
function basePublica() {
  return `${getConfig().apiUrl.replace(/\/$/, "")}/publico/landing-pages`;
}
async function handlePublico(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const err = new Error(body.detail || "Erro na requisi\xE7\xE3o");
    err.status = res.status;
    throw err;
  }
  return res.json();
}
var esperar = (ms) => new Promise((r) => setTimeout(r, ms));
async function comRetentativa(tentar, limiteMs) {
  const inicio = Date.now();
  let espera = 1e3;
  for (; ; ) {
    try {
      return await tentar();
    } catch (e) {
      const temporario = !e.status || e.status >= 500;
      if (!temporario || Date.now() - inicio + espera > limiteMs) throw e;
      await esperar(espera);
      espera = Math.min(espera * 2, 8e3);
    }
  }
}
async function buscarLandingPagePublica(slug) {
  return comRetentativa(async () => handlePublico(await fetch(`${basePublica()}/${slug}`)), 9e4);
}
async function buscarPaginaInicialPublica() {
  const host = typeof window !== "undefined" ? window.location.hostname : "";
  return comRetentativa(async () => handlePublico(await fetch(`${basePublica()}/_inicio?host=${encodeURIComponent(host)}`)), 9e4);
}
async function registrarVisualizacao(slug) {
  try {
    await fetch(`${basePublica()}/${slug}/visualizacao`, { method: "POST" });
  } catch {
  }
}
function registrarCliqueWhatsApp(slug) {
  const url = `${basePublica()}/${slug}/clique-whatsapp`;
  try {
    if (navigator.sendBeacon && navigator.sendBeacon(url)) return;
    fetch(url, { method: "POST", keepalive: true }).catch(() => {
    });
  } catch {
  }
}
async function enviarLeadLandingPage(slug, payload) {
  return comRetentativa(async () => handlePublico(await fetch(`${basePublica()}/${slug}/lead`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  })), 6e4);
}
async function listarEmpresas() {
  return handle(await req(`${base()}/empresas`, { headers: headers() }));
}
async function criarEmpresa(nome) {
  return handle(await req(`${base()}/empresas`, {
    method: "POST",
    headers: headers({ "Content-Type": "application/json" }),
    body: JSON.stringify({ nome })
  }));
}
async function obterConfiguracoes(empresaId = 1) {
  return handle(await req(`${base()}/configuracoes?empresa_id=${empresaId}`, { headers: headers() }));
}
async function salvarConfiguracoes(payload, empresaId = 1) {
  return handle(await req(`${base()}/configuracoes?empresa_id=${empresaId}`, {
    method: "PUT",
    headers: headers({ "Content-Type": "application/json" }),
    body: JSON.stringify(payload)
  }));
}
async function buscarAvaliacoesGoogle(slug = "") {
  return handlePublico(await fetch(`${basePublica()}/avaliacoes-google?slug=${encodeURIComponent(slug)}`));
}
async function testarAvaliacoesGoogle(busca) {
  return handle(await req(`${base()}/avaliacoes-google/teste?busca=${encodeURIComponent(busca)}`, { headers: headers() }));
}

// js/landing-pages/src/avaliacoesGoogle.jsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var slugAtual = "";
var promessa = null;
function definirPaginaDasAvaliacoes(slug) {
  if (slug !== slugAtual) {
    slugAtual = slug || "";
    promessa = null;
  }
}
function carregar() {
  if (!promessa) {
    promessa = buscarAvaliacoesGoogle(slugAtual).then((d) => d?.ativo && d.avaliacoes?.length ? d : null).catch(() => {
      promessa = null;
      return null;
    });
  }
  return promessa;
}
function useAvaliacoesGoogle(ligado) {
  const [dados, setDados] = useState(null);
  useEffect2(() => {
    if (!ligado) {
      setDados(null);
      return;
    }
    let vivo = true;
    carregar().then((d) => {
      if (vivo) setDados(d);
    });
    return () => {
      vivo = false;
    };
  }, [ligado]);
  return ligado ? dados : null;
}
function formatarNota(nota) {
  return Number(nota || 0).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}
function LogoGoogle({ size = 20 }) {
  return /* @__PURE__ */ jsxs2("svg", { width: size, height: size, viewBox: "0 0 48 48", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx2("path", { fill: "#FFC107", d: "M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" }),
    /* @__PURE__ */ jsx2("path", { fill: "#FF3D00", d: "M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" }),
    /* @__PURE__ */ jsx2("path", { fill: "#4CAF50", d: "M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" }),
    /* @__PURE__ */ jsx2("path", { fill: "#1976D2", d: "M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" })
  ] });
}
function FotoAutor({ avaliacao, size = 40 }) {
  const [falhou, setFalhou] = useState(false);
  const estilo = { width: size, height: size, borderRadius: 999, flexShrink: 0 };
  if (avaliacao.foto_url && !falhou) {
    return /* @__PURE__ */ jsx2("img", { src: avaliacao.foto_url, alt: "", style: { ...estilo, objectFit: "cover" }, referrerPolicy: "no-referrer", onError: () => setFalhou(true) });
  }
  return /* @__PURE__ */ jsx2("span", { style: { ...estilo, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "#5F6368", color: "#fff", fontWeight: 700, fontSize: size * 0.45 }, children: (avaliacao.autor || "?").trim().charAt(0).toUpperCase() });
}

// js/landing-pages/src/templateLeader.jsx
import { Fragment, jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var LEADER_IDIOMAS = [["pt", "Portugu\xEAs"], ["en", "Ingl\xEAs"], ["es", "Espanhol"]];
var LEADER_TEXTOS_FIXOS = {
  pt: {
    lang: "pt-BR",
    estrelas: (n) => `${n} de 5 estrelas`,
    anteriores: "Avalia\xE7\xF5es anteriores",
    mais: "Mais avalia\xE7\xF5es",
    grupo: (i) => `Ir para o grupo ${i}`,
    total: "avalia\xE7\xF5es no Google",
    ler: "Ler no Google",
    todas: "Ver todas as avalia\xE7\xF5es no Google",
    mapa: "Mapa",
    cliente: "Cliente"
  },
  en: {
    lang: "en",
    estrelas: (n) => `${n} out of 5 stars`,
    anteriores: "Previous reviews",
    mais: "More reviews",
    grupo: (i) => `Go to group ${i}`,
    total: "reviews on Google",
    ler: "Read on Google",
    todas: "See all reviews on Google",
    mapa: "Map",
    cliente: "Customer"
  },
  es: {
    lang: "es",
    estrelas: (n) => `${n} de 5 estrellas`,
    anteriores: "Rese\xF1as anteriores",
    mais: "M\xE1s rese\xF1as",
    grupo: (i) => `Ir al grupo ${i}`,
    total: "rese\xF1as en Google",
    ler: "Leer en Google",
    todas: "Ver todas las rese\xF1as en Google",
    mapa: "Mapa",
    cliente: "Cliente"
  }
};
var textosFixosLeader = (idioma) => LEADER_TEXTOS_FIXOS[idioma] || LEADER_TEXTOS_FIXOS.pt;
var LEADER_COR_ESCURA = "#020B26";
var LEADER_COR_DESTAQUE = "#00B6D5";
var LEADER_DEGRADE_PADRAO = 50;
var LEADER_TEXTOS = {
  whatsapp_mensagem: "Ol\xE1! Vim pela p\xE1gina e gostaria de mais informa\xE7\xF5es.",
  botao_texto: "Falar pelo WhatsApp",
  hero_selo: "\xD3tica \xB7 \xF3culos de grau, sol e lentes de contato",
  hero_titulo: "Enxergue melhor ainda hoje.",
  hero_texto: "Atendimento consultivo, arma\xE7\xE3o certa para o seu rosto e lentes indicadas para a sua rotina.",
  hero_link_texto: "ou visitar a loja",
  problema_selo: "O problema",
  problema_titulo: "Enxergar mal afeta muito mais do que parece.",
  problema_texto: "Dor de cabe\xE7a, vista cansada, dificuldade para ler ou enxergar longe. Muita gente convive com isso por tanto tempo que nem percebe o quanto est\xE1 perdendo.",
  problema_caixa: "Aqui \xE9 diferente.",
  solucao_selo: "A solu\xE7\xE3o",
  solucao_titulo: "A \xF3tica que resolve o seu problema de vis\xE3o.",
  solucao_texto: "N\xE3o viemos s\xF3 vender \xF3culos. O atendimento come\xE7a entendendo a sua rotina e o que voc\xEA precisa enxergar melhor; a partir da\xED, indicamos a arma\xE7\xE3o e as lentes ideais para o seu caso.",
  servicos_selo: "O que oferecemos",
  servicos_titulo: "Tudo que voc\xEA precisa para enxergar melhor",
  faixa_titulo: "Atendimento sem pressa",
  faixa_texto: "Tire suas d\xFAvidas antes de sair de casa: respondemos pelo WhatsApp.",
  passos_selo: "Como funciona",
  passos_titulo: "Do atendimento ao \xF3culos no rosto",
  prova_selo: "Prova social",
  prova_titulo: "Clientes que chegaram com dor de cabe\xE7a e sa\xEDram enxergando.",
  prova_texto: "Depois dos \xF3culos certos: menos dor de cabe\xE7a, mais disposi\xE7\xE3o e a autoestima l\xE1 em cima.",
  faq_selo: "D\xFAvidas frequentes",
  faq_titulo: "D\xFAvidas que aparecem antes de escolher uma \xF3tica",
  contato_selo: "Venha nos visitar",
  contato_titulo: "Hoje voc\xEA ainda pode sair enxergando melhor.",
  contato_texto: "Venha at\xE9 a loja ou fale pelo WhatsApp. A gente cuida do resto, do atendimento \xE0 entrega dos \xF3culos ajustados no seu rosto.",
  uber_texto: "Pedir um Uber",
  rotas_texto: "Ver rotas no Google Maps",
  rodape_titulo: "Sua \xF3tica \u2014 \xF3culos de grau, sol e lentes de contato",
  rodape_texto: `\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} Todos os direitos reservados.`
};
var LEADER_SERVICOS_PADRAO = [
  { titulo: "\xD3culos de grau", descricao: "Arma\xE7\xF5es para todos os estilos e formatos de rosto, com a lente indicada para a sua receita." },
  { titulo: "\xD3culos de sol", descricao: "Prote\xE7\xE3o de verdade para os olhos, com arma\xE7\xF5es que combinam com o seu jeito." },
  { titulo: "Lentes de contato", descricao: "Para quem prefere ficar sem \xF3culos, com orienta\xE7\xE3o sobre uso, adapta\xE7\xE3o e cuidados." }
];
var LEADER_SERVICOS_ICONES = [Eye, Sun, CircleDot, Zap];
var LEADER_PASSOS_PADRAO = [
  { titulo: "Atendimento consultivo", descricao: "Entendemos sua rotina e o que voc\xEA precisa enxergar melhor antes de mostrar qualquer produto." },
  { titulo: "Escolha da arma\xE7\xE3o", descricao: "Orienta\xE7\xE3o sincera sobre o que valoriza o seu rosto, n\xE3o s\xF3 o que est\xE1 em promo\xE7\xE3o." },
  { titulo: "Defini\xE7\xE3o da lente", descricao: "A lente certa para a sua receita: antirreflexo, fotossens\xEDvel, multifocal e mais." },
  { titulo: "Montagem", descricao: "Montamos e conferimos cada \xF3culos com cuidado antes da entrega." },
  { titulo: "Entrega ajustada", descricao: "Os \xF3culos saem regulados no seu rosto, e o p\xF3s-venda acompanha a sua adapta\xE7\xE3o." }
];
var LEADER_PASSOS_ICONES = [User, Glasses, Eye, Wrench, CircleCheck];
var LEADER_FAQ_PADRAO = [
  { pergunta: '"Vai ficar bom em mim?"', resposta: "A gente ajuda voc\xEA a escolher a arma\xE7\xE3o pelo formato do rosto, pelo estilo e pela rotina. Voc\xEA s\xF3 leva quando estiver seguro." },
  { pergunta: '"Ser\xE1 que vou me adaptar aos \xF3culos?"', resposta: "Explicamos como \xE9 a adapta\xE7\xE3o e acompanhamos voc\xEA depois da entrega. Se algo incomodar, \xE9 s\xF3 voltar." },
  { pergunta: '"Vale o pre\xE7o?"', resposta: "Temos op\xE7\xF5es para v\xE1rios or\xE7amentos e mostramos a diferen\xE7a entre as lentes, para voc\xEA decidir com clareza." },
  { pergunta: '"E se eu n\xE3o tiver receita atualizada?"', resposta: "Fale com a gente pelo WhatsApp: indicamos onde fazer o exame e ajudamos a ler a sua receita." }
];
var LEADER_RODAPE_ITENS_PADRAO = ["Atendimento consultivo", "\xD3culos ajustados no rosto", "P\xF3s-venda garantido"];
var FONTE_HREF = "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap";
var FONTE_TITULO = "var(--olp-fonte, 'Syne'), ui-sans-serif, system-ui, sans-serif";
var FONTE_TEXTO = "var(--olp-fonte, 'DM Sans'), ui-sans-serif, system-ui, sans-serif";
function useFontesLeader() {
  useEffect3(() => {
    if (document.querySelector(`link[href="${FONTE_HREF}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONTE_HREF;
    document.head.appendChild(link);
  }, []);
}
function hexParaRgb(hex) {
  let h = String(hex || "").replace("#", "").trim();
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
function rgba(hex, alfa) {
  const rgb = hexParaRgb(hex) || [0, 0, 0];
  return `rgba(${rgb.join(", ")}, ${alfa})`;
}
function misturar(a, b, t) {
  const x = hexParaRgb(a) || [0, 0, 0];
  const y = hexParaRgb(b) || [0, 0, 0];
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
function numeroWhatsApp(numero) {
  const d = String(numero || "").replace(/\D/g, "");
  return d.length === 10 || d.length === 11 ? `55${d}` : d;
}
function lerCoordenadas(texto) {
  const m = String(texto || "").match(/(-?\d+(?:[.,]\d+)?)\s*[,;\s]\s*(-?\d+(?:[.,]\d+)?)/);
  if (!m) return null;
  const lat = Number(m[1].replace(",", "."));
  const lng = Number(m[2].replace(",", "."));
  return Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { lat, lng } : null;
}
function linkUber({ coordenadas, nome, endereco }) {
  if (!coordenadas) return null;
  const p = new URLSearchParams({ action: "setPickup", pickup: "my_location" });
  p.set("dropoff[latitude]", String(coordenadas.lat));
  p.set("dropoff[longitude]", String(coordenadas.lng));
  if (nome) p.set("dropoff[nickname]", nome);
  if (endereco) p.set("dropoff[formatted_address]", endereco);
  return `https://m.uber.com/ul/?${p.toString()}`;
}
function destinoMaps({ coordenadas, nome, endereco }) {
  if (endereco) return [nome, endereco].filter(Boolean).join(", ");
  return coordenadas ? `${coordenadas.lat},${coordenadas.lng}` : null;
}
function linkRotasMaps(local) {
  const destino = destinoMaps(local);
  return destino ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destino)}` : null;
}
function linkMapaEmbutido(local) {
  const destino = destinoMaps(local);
  return destino ? `https://maps.google.com/maps?q=${encodeURIComponent(destino)}&z=16&output=embed` : null;
}
var CSS = `
.olp-ld { container: olp-ld / inline-size; font-family: ${FONTE_TEXTO}; color: var(--ld-texto); background: #fff; overflow-wrap: break-word; }
.olp-ld *, .olp-ld *::before, .olp-ld *::after { box-sizing: border-box; }
.olp-ld h1, .olp-ld h2, .olp-ld h3 { font-family: ${FONTE_TITULO}; font-weight: 800; margin: 0; letter-spacing: -0.01em; }
.olp-ld p { margin: 0; }
.olp-ld-wrap { width: 100%; max-width: 1180px; margin: 0 auto; padding: 0 20px; }
.olp-ld-sec { padding: 56px 0; }
.olp-ld-claro { background: #F4F7FC; }
.olp-ld-escuro { background: var(--ld-escura); color: rgba(255,255,255,.92); }
.olp-ld-selo { font-family: ${FONTE_TITULO}; font-weight: 700; font-size: 14px; letter-spacing: .08em; text-transform: uppercase; color: var(--ld-destaque-texto); margin-bottom: 12px; }
.olp-ld-escuro .olp-ld-selo, .olp-ld-hero .olp-ld-selo { color: var(--ld-destaque); }
.olp-ld-h1 { font-size: 32px; line-height: 1.08; color: #fff; }
.olp-ld-h2 { font-size: 28px; line-height: 1.12; color: var(--ld-escura); }
.olp-ld-escuro .olp-ld-h2 { color: #fff; }
.olp-ld-dest { color: var(--ld-destaque-texto); }
.olp-ld-hero .olp-ld-dest, .olp-ld-escuro .olp-ld-dest { color: var(--ld-destaque); }
.olp-ld-corpo { font-size: 16px; line-height: 1.65; font-weight: 500; white-space: pre-line; }
.olp-ld-centro { text-align: center; }
.olp-ld-centro .olp-ld-acoes { justify-content: center; }

/* Bot\xF5es */
.olp-ld-acoes { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 24px; margin-top: 28px; }
.olp-ld-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 54px; padding: 14px 30px; border-radius: 999px; border: 0; cursor: pointer;
  font-family: ${FONTE_TITULO}; font-weight: 700; font-size: 16px; color: #fff; text-decoration: none; white-space: nowrap; background: var(--ld-btn); box-shadow: 0 8px 22px -10px var(--ld-destaque); transition: transform .15s, filter .15s; }
.olp-ld-btn:hover { transform: translateY(-1px); filter: brightness(1.06); }
.olp-ld-btn svg { width: 20px; height: 20px; flex-shrink: 0; }
.olp-ld-link { font-family: ${FONTE_TITULO}; font-weight: 700; font-size: 15px; color: #fff; text-decoration: underline; text-underline-offset: 4px; background: none; border: 0; cursor: pointer; padding: 6px 0; }

/* Banner com degrad\xEA (cor s\xF3lida \u2194 foto). Celular: foto em cima, desbotando para baixo. */
.olp-ld-banner { position: relative; background: var(--ld-fundo); overflow: hidden; }
.olp-ld-banner-foto { position: relative; height: 320px; }
.olp-ld-banner-foto img, .olp-ld-banner-foto .olp-ld-vazio { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; }
.olp-ld-banner-foto::after { content: ''; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(180deg, var(--ld-fundo-0) 0%, var(--ld-fundo-0) calc(100% - var(--ld-degrade-cel)), var(--ld-fundo) 100%); }
.olp-ld-banner-texto { position: relative; z-index: 1; margin-top: -72px; padding: 0 20px 52px; text-align: center; }
.olp-ld-banner-texto .olp-ld-acoes { justify-content: center; }
.olp-ld-logo { height: 40px; width: auto; max-width: 220px; object-fit: contain; margin: 0 auto 22px; display: block; }
/* v0.15.0: logo todo branco (PNG com fundo transparente) e op\xE7\xE3o de esconder no celular. */
.olp-ld-logo[data-cor="branca"] { filter: brightness(0) invert(1); }
.olp-ld-logo[data-celular="ocultar"] { display: none; }

/* Problema / contato: imagem + texto */
.olp-ld-duo { display: grid; grid-template-columns: 1fr; gap: 32px; align-items: center; }
.olp-ld-duo-img { width: 100%; border-radius: 24px; object-fit: cover; aspect-ratio: 1 / 1; }
.olp-ld-duo-texto { text-align: center; }
.olp-ld-duo-texto .olp-ld-acoes { justify-content: center; }
.olp-ld-caixa { display: inline-block; margin-top: 26px; padding: 16px 22px; border-radius: 12px; color: #fff; font-weight: 700; font-size: 17px; background: var(--ld-caixa); }
.olp-ld-btn.olp-ld-caixa-btn { margin-top: 26px; }
.olp-ld-form { margin: 28px auto 0; max-width: 440px; text-align: left; }
.olp-ld-contato-img { width: 100%; max-height: 420px; object-fit: contain; object-position: bottom; }

/* Servi\xE7os */
.olp-ld-cards { display: grid; grid-template-columns: 1fr; gap: 16px; margin-top: 36px; }
.olp-ld-card { background: #fff; border-radius: 18px; padding: 26px 24px; box-shadow: 0 1px 2px rgba(2,11,38,.04); }
.olp-ld-icone { width: 48px; height: 48px; border-radius: 12px; background: var(--ld-escura); color: var(--ld-destaque); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
.olp-ld-icone img { width: 26px; height: 26px; object-fit: contain; }
.olp-ld-card h3 { font-size: 19px; font-weight: 700; color: var(--ld-escura); margin-bottom: 8px; }
.olp-ld-card p { font-size: 16px; line-height: 1.6; font-weight: 500; }
.olp-ld-faixa { margin-top: 16px; border-radius: 18px; padding: 30px 24px; background: var(--ld-caixa); color: rgba(255,255,255,.92); display: flex; flex-direction: column; gap: 22px; align-items: center; text-align: center; }
.olp-ld-faixa h3 { font-size: 21px; font-weight: 700; color: #fff; margin-bottom: 6px; }
.olp-ld-faixa p { font-size: 16px; line-height: 1.6; }
.olp-ld-faixa .olp-ld-acoes { margin-top: 0; }

/* Passo a passo (linha do tempo) */
.olp-ld-passos { max-width: 760px; margin: 40px auto 0; }
.olp-ld-passo { display: grid; grid-template-columns: 48px 1fr; column-gap: 20px; }
.olp-ld-passo-marca { display: flex; flex-direction: column; align-items: center; }
.olp-ld-passo-bola { width: 48px; height: 48px; border-radius: 999px; background: var(--ld-escura); color: var(--ld-destaque); border: 2px solid var(--ld-destaque); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.olp-ld-passo-bola img { width: 24px; height: 24px; object-fit: contain; }
.olp-ld-passo-linha { width: 2px; flex: 1; min-height: 24px; background: linear-gradient(180deg, var(--ld-destaque), var(--ld-escura)); }
.olp-ld-passo-corpo { padding: 10px 0 34px; }
.olp-ld-passo:last-child .olp-ld-passo-corpo { padding-bottom: 8px; }
.olp-ld-passo h3 { font-size: 18px; font-weight: 700; color: var(--ld-escura); margin-bottom: 6px; }
.olp-ld-passo p { font-size: 16px; line-height: 1.6; font-weight: 500; }

/* Galeria: carrossel com rolagem no celular, grade no tablet/desktop */
.olp-ld-galeria { display: grid; grid-auto-flow: column; grid-auto-columns: 84%; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 20px 6px; scrollbar-width: none; }
.olp-ld-galeria::-webkit-scrollbar { display: none; }
.olp-ld-galeria > * { scroll-snap-align: center; width: 100%; aspect-ratio: 1 / 1; border-radius: 18px; object-fit: cover; }

/* Depoimentos (fundo escuro) */
.olp-ld-depos { display: grid; grid-template-columns: 1fr; gap: 16px; margin-top: 36px; text-align: left; }
.olp-ld-depo { border-radius: 18px; padding: 24px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.12); }
.olp-ld-depo p { font-size: 16px; line-height: 1.6; }
.olp-ld-depo strong { display: block; margin-top: 12px; font-family: ${FONTE_TITULO}; font-size: 16px; color: var(--ld-destaque); }
.olp-ld-estrelas { display: flex; gap: 3px; color: #FBBF24; margin-bottom: 10px; }

/* Avalia\xE7\xF5es do Google (v0.15.0) */
.olp-ld-google-resumo { display: inline-flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px 12px; margin-top: 28px; padding: 12px 20px; border-radius: 999px;
  background: #fff; color: #202124; text-decoration: none; font-size: 16px; font-weight: 500; }
.olp-ld-google-resumo strong { font-family: ${FONTE_TITULO}; font-size: 20px; }
.olp-ld-google-resumo .olp-ld-estrelas { margin: 0; }
a.olp-ld-google-resumo:hover { filter: brightness(.97); }
.olp-ld-depo-autor { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
.olp-ld-depo-autor > div { min-width: 0; flex: 1; }
.olp-ld-depo .olp-ld-depo-autor strong { margin: 0; }
.olp-ld-depo-autor span { display: block; font-size: 14px; color: rgba(255,255,255,.7); }
.olp-ld-depo-texto { display: -webkit-box; -webkit-line-clamp: 12; -webkit-box-orient: vertical; overflow: hidden; }
.olp-ld-depo-link { display: inline-block; margin-top: 12px; font-size: 14px; font-weight: 700; color: var(--ld-destaque); text-decoration: underline; text-underline-offset: 3px; }
.olp-ld-google-todas { margin-top: 28px; }

/* Carrossel das avalia\xE7\xF5es (v0.17.0): celular 1 cart\xE3o (com a ponta do pr\xF3ximo), tablet 2, desktop 3.
   Desliza com o dedo/trackpad (scroll-snap) ou pelas setas; bolinhas mostram a posi\xE7\xE3o. */
.olp-ld-carrossel { margin-top: 36px; text-align: left; }
.olp-ld-trilho { display: grid; grid-auto-flow: column; grid-auto-columns: 86%; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory;
  scrollbar-width: none; -webkit-overflow-scrolling: touch; overscroll-behavior-x: contain; }
.olp-ld-trilho::-webkit-scrollbar { display: none; }
.olp-ld-trilho > .olp-ld-depo { scroll-snap-align: start; }
.olp-ld-carrossel-nav { display: flex; align-items: center; justify-content: center; gap: 16px; margin-top: 20px; }
.olp-ld-seta { width: 44px; height: 44px; border-radius: 999px; border: 1px solid rgba(255,255,255,.25); background: rgba(255,255,255,.08); color: #fff;
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer; transition: background .15s, opacity .15s; }
.olp-ld-seta:hover:not(:disabled) { background: rgba(255,255,255,.18); }
.olp-ld-seta:disabled { opacity: .3; cursor: default; }
.olp-ld-pontos { display: flex; gap: 8px; }
.olp-ld-pontos button { width: 10px; height: 10px; padding: 0; border-radius: 999px; border: 0; cursor: pointer; background: rgba(255,255,255,.3); transition: width .2s, background .2s; }
.olp-ld-pontos button[aria-current="true"] { width: 24px; background: var(--ld-destaque); }

/* FAQ */
.olp-ld-faq { max-width: 720px; margin: 36px auto 0; display: flex; flex-direction: column; gap: 12px; }
.olp-ld-faq-item { background: #fff; border-radius: 12px; box-shadow: 0 1px 2px rgba(2,11,38,.05); }
.olp-ld-faq-q { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 18px 20px; background: none; border: 0; cursor: pointer; text-align: left;
  font-family: ${FONTE_TITULO}; font-weight: 700; font-size: 16px; color: var(--ld-escura); }
.olp-ld-faq-q svg { flex-shrink: 0; transition: transform .2s; }
.olp-ld-faq-item[data-aberto="1"] .olp-ld-faq-q svg { transform: rotate(45deg); }
.olp-ld-faq-r { padding: 0 20px 18px; font-size: 16px; line-height: 1.6; font-weight: 500; }

/* Endere\xE7o */
.olp-ld-endereco { display: inline-flex; align-items: center; gap: 8px; margin-top: 20px; font-size: 16px; color: var(--ld-escura); text-decoration: none; }
.olp-ld-endereco strong { font-weight: 700; }
a.olp-ld-endereco:hover { text-decoration: underline; }

/* Como chegar: mapa + bot\xF5es de Uber e rotas */
.olp-ld-mapa { width: 100%; height: 320px; border: 0; border-radius: 24px; display: block; background: #E5E7EB; box-shadow: 0 1px 2px rgba(2,11,38,.06); }
.olp-ld-contato[data-mapa="1"] { padding-bottom: 56px !important; }
.olp-ld-chegar { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 16px; justify-content: center; }
.olp-ld-chegar a { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; padding: 12px 24px; border-radius: 999px;
  font-family: ${FONTE_TITULO}; font-weight: 700; font-size: 16px; text-decoration: none; white-space: nowrap; transition: transform .15s, filter .15s; }
.olp-ld-chegar a:hover { transform: translateY(-1px); filter: brightness(1.12); }
.olp-ld-chegar svg { width: 20px; height: 20px; flex-shrink: 0; }
.olp-ld-uber { background: #000000; color: #FFFFFF; }
.olp-ld-maps { background: #1A73E8; color: #FFFFFF; }

/* Rodap\xE9 */
.olp-ld-rodape { padding: 30px 0; text-align: center; }
.olp-ld-rodape h3 { font-size: 18px; font-weight: 700; color: #fff; }
.olp-ld-rodape ul { list-style: none; margin: 14px 0 0; padding: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 26px; font-size: 16px; }
.olp-ld-rodape li { display: inline-flex; align-items: center; gap: 8px; }
.olp-ld-rodape li::before { content: ''; width: 6px; height: 6px; border-radius: 999px; background: var(--ld-destaque); }
.olp-ld-copy { padding: 14px 20px; text-align: center; font-size: 14px; font-weight: 700; background: var(--ld-destaque); color: var(--ld-escura); }

.olp-ld-vazio { background: #E5E7EB; color: #9CA3AF; display: flex; align-items: center; justify-content: center; }

/* \u2500\u2500 Tablet \u2500\u2500 */
@container olp-ld (min-width: 640px) {
  .olp-ld-wrap { padding: 0 32px; }
  .olp-ld-sec { padding: 72px 0; }
  .olp-ld-h1 { font-size: 42px; }
  .olp-ld-h2 { font-size: 36px; }
  .olp-ld-corpo { font-size: 17px; }

  .olp-ld-banner { display: flex; align-items: center; min-height: var(--ld-banner-alt-tab); }
  .olp-ld-banner-foto { position: absolute; top: 0; right: 0; bottom: 0; width: var(--ld-foto-larg-tab); height: auto; }
  .olp-ld-banner-foto::after {
    background:
      linear-gradient(90deg, var(--ld-fundo) 0%, var(--ld-fundo-0) var(--ld-degrade)),
      linear-gradient(0deg, var(--ld-fundo-60) 0%, var(--ld-fundo-0) 22%);
  }
  .olp-ld-banner-texto { width: 100%; max-width: 1180px; margin: 0 auto; padding: 64px 32px; text-align: left; }
  .olp-ld-banner-texto > * { max-width: var(--ld-texto-larg-tab); }
  .olp-ld-banner-texto .olp-ld-acoes { justify-content: flex-start; }
  .olp-ld-logo { margin: 0 0 24px; }
  .olp-ld-logo[data-celular="ocultar"] { display: block; }

  .olp-ld-duo { grid-template-columns: 1fr 1fr; gap: 40px; }
  .olp-ld-duo-texto { text-align: left; }
  .olp-ld-duo-texto .olp-ld-acoes { justify-content: flex-start; }
  .olp-ld-duo-img { aspect-ratio: 4 / 5; }
  .olp-ld-contato .olp-ld-duo-texto { order: 2; }
  .olp-ld-form { margin-left: 0; }
  .olp-ld-chegar { justify-content: flex-start; }
  .olp-ld-mapa { height: 420px; }
  .olp-ld-contato[data-mapa="1"] { padding-bottom: 72px !important; }

  .olp-ld-cards { grid-template-columns: repeat(3, 1fr); }
  .olp-ld-cards[data-n="4"] { grid-template-columns: repeat(2, 1fr); }
  .olp-ld-cards[data-n="2"] { grid-template-columns: repeat(2, 1fr); }
  .olp-ld-cards[data-n="1"] { grid-template-columns: 1fr; }
  .olp-ld-faixa { flex-direction: row; text-align: left; justify-content: space-between; padding: 30px 32px; }

  .olp-ld-galeria { grid-auto-flow: row; grid-auto-columns: auto; grid-template-columns: repeat(3, 1fr); overflow: visible; padding: 0 32px; }

  .olp-ld-depos { grid-template-columns: repeat(2, 1fr); }
  .olp-ld-trilho { grid-auto-columns: calc((100% - 16px) / 2); }
}

/* \u2500\u2500 Desktop \u2500\u2500 */
@container olp-ld (min-width: 1024px) {
  .olp-ld-sec { padding: 96px 0; }
  .olp-ld-h1 { font-size: 58px; line-height: 1.04; }
  .olp-ld-h2 { font-size: 46px; line-height: 1.08; }
  .olp-ld-corpo { font-size: 18px; }
  .olp-ld-banner { min-height: var(--ld-banner-alt-desk); }
  .olp-ld-banner-foto { width: var(--ld-foto-larg-desk); }
  .olp-ld-banner-texto > * { max-width: var(--ld-texto-larg-desk); }
  .olp-ld-duo { gap: 64px; }
  .olp-ld-cards { gap: 20px; }
  .olp-ld-cards[data-n="4"] { grid-template-columns: repeat(4, 1fr); }
  .olp-ld-faixa { padding: 32px 40px; }
  .olp-ld-galeria { gap: 16px; }
  .olp-ld-depos { grid-template-columns: repeat(3, 1fr); }
  .olp-ld-trilho { grid-auto-columns: calc((100% - 32px) / 3); }
  .olp-ld-depos[data-n="2"] { grid-template-columns: repeat(2, 1fr); }
  .olp-ld-depos[data-n="1"] { grid-template-columns: 1fr; max-width: 640px; margin-left: auto; margin-right: auto; }
}

@media (prefers-reduced-motion: reduce) { .olp-ld-btn, .olp-ld-faq-q svg, .olp-ld-chegar a, .olp-ld-seta, .olp-ld-pontos button { transition: none; } .olp-ld-trilho { scroll-behavior: auto; } }
`;
function Imagem({ src, className }) {
  if (src) return /* @__PURE__ */ jsx3("img", { src, alt: "", className });
  return /* @__PURE__ */ jsx3("div", { className: `${className} olp-ld-vazio`, children: /* @__PURE__ */ jsx3(ImageIcon, { size: 32 }) });
}
function Titulo({ como: Tag = "h2", className, texto, destaque }) {
  return /* @__PURE__ */ jsxs3(Tag, { className, children: [
    texto,
    texto && destaque ? " " : "",
    destaque && /* @__PURE__ */ jsx3("span", { className: "olp-ld-dest", children: destaque })
  ] });
}
function BotaoAcao({ texto, wpp, irParaContato }) {
  if (wpp) {
    return /* @__PURE__ */ jsxs3("a", { href: wpp, target: "_blank", rel: "noopener noreferrer", className: "olp-ld-btn", children: [
      /* @__PURE__ */ jsx3(IconeWhatsApp, {}),
      texto
    ] });
  }
  return /* @__PURE__ */ jsx3("button", { type: "button", onClick: irParaContato, className: "olp-ld-btn", children: texto });
}
function BannerDegrade({ secao, fundo, imagem, degrade, alturaDesk, alturaTab, larguraFotoDesk, larguraFotoTab, larguraTextoDesk, larguraTextoTab, className = "", children }) {
  const estilo = {
    "--ld-fundo": fundo,
    "--ld-fundo-0": rgba(fundo, 0),
    "--ld-fundo-60": rgba(fundo, 0.6),
    // Largura do degradê: no desktop/tablet, em % da largura da foto; no celular, da altura.
    "--ld-degrade": `${degrade}%`,
    "--ld-degrade-cel": `${Math.max(30, Math.min(85, degrade + 5))}%`,
    "--ld-banner-alt-desk": alturaDesk,
    "--ld-banner-alt-tab": alturaTab,
    "--ld-foto-larg-desk": larguraFotoDesk,
    "--ld-foto-larg-tab": larguraFotoTab,
    "--ld-texto-larg-desk": larguraTextoDesk,
    "--ld-texto-larg-tab": larguraTextoTab
  };
  return /* @__PURE__ */ jsxs3("section", { "data-secao": secao, className: `olp-ld-banner ${className}`, style: estilo, children: [
    /* @__PURE__ */ jsx3("div", { className: "olp-ld-banner-foto", children: /* @__PURE__ */ jsx3(Imagem, { src: imagem }) }),
    /* @__PURE__ */ jsx3("div", { className: "olp-ld-banner-texto", children })
  ] });
}
function ItemFaq({ item }) {
  const [aberto, setAberto] = useState2(false);
  return /* @__PURE__ */ jsxs3("div", { className: "olp-ld-faq-item", "data-aberto": aberto ? "1" : "0", children: [
    /* @__PURE__ */ jsxs3("button", { type: "button", className: "olp-ld-faq-q", "aria-expanded": aberto, onClick: () => setAberto((a) => !a), children: [
      item.pergunta,
      /* @__PURE__ */ jsx3(Plus, { size: 20 })
    ] }),
    aberto && item.resposta && /* @__PURE__ */ jsx3("p", { className: "olp-ld-faq-r", children: item.resposta })
  ] });
}
function IconeItem({ item, Padrao, size }) {
  if (item?.icone_url) return /* @__PURE__ */ jsx3("img", { src: item.icone_url, alt: "" });
  return Padrao ? /* @__PURE__ */ jsx3(Padrao, { size, strokeWidth: 1.75 }) : null;
}
function Estrelas({ nota = 5, size = 18, fixos = textosFixosLeader("pt") }) {
  return /* @__PURE__ */ jsx3("div", { className: "olp-ld-estrelas", "aria-label": fixos.estrelas(nota), children: Array.from({ length: 5 }).map((_, j) => /* @__PURE__ */ jsx3(Star, { size, fill: j < Math.round(nota) ? "currentColor" : "none" }, j)) });
}
function Carrossel({ children, fixos = textosFixosLeader("pt") }) {
  const trilho = useRef2(null);
  const [estado, setEstado] = useState2({ pagina: 0, paginas: 1 });
  function geometria(t) {
    const card = t?.firstElementChild;
    if (!card) return null;
    const passo = card.offsetWidth + (parseFloat(getComputedStyle(t).columnGap) || 0);
    return { passo, porVez: Math.max(1, Math.round((t.clientWidth + 1) / passo)) };
  }
  function medir() {
    const t = trilho.current;
    const g = geometria(t);
    if (!g) return;
    const { passo, porVez } = g;
    const paginas2 = Math.max(1, Math.ceil(t.children.length / porVez));
    const fim = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
    const pagina2 = fim ? paginas2 - 1 : Math.min(paginas2 - 1, Math.round(t.scrollLeft / (passo * porVez)));
    setEstado((e) => e.pagina === pagina2 && e.paginas === paginas2 ? e : { pagina: pagina2, paginas: paginas2 });
  }
  useEffect3(() => {
    medir();
    const t = trilho.current;
    if (!t || typeof ResizeObserver === "undefined") return;
    const obs = new ResizeObserver(medir);
    obs.observe(t);
    return () => obs.disconnect();
  }, []);
  function irPara(pagina2) {
    const t = trilho.current;
    const g = geometria(t);
    if (!g) return;
    const reduzido = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    t.scrollTo({ left: pagina2 * g.porVez * g.passo, behavior: reduzido ? "auto" : "smooth" });
  }
  const { pagina, paginas } = estado;
  return /* @__PURE__ */ jsxs3("div", { className: "olp-ld-carrossel", children: [
    /* @__PURE__ */ jsx3("div", { ref: trilho, className: "olp-ld-trilho", onScroll: medir, children }),
    paginas > 1 && /* @__PURE__ */ jsxs3("div", { className: "olp-ld-carrossel-nav", children: [
      /* @__PURE__ */ jsx3("button", { type: "button", className: "olp-ld-seta", onClick: () => irPara(pagina - 1), disabled: pagina === 0, "aria-label": fixos.anteriores, children: /* @__PURE__ */ jsx3(ChevronLeft, { size: 22 }) }),
      /* @__PURE__ */ jsx3("div", { className: "olp-ld-pontos", children: Array.from({ length: paginas }).map((_, i) => /* @__PURE__ */ jsx3("button", { type: "button", onClick: () => irPara(i), "aria-label": fixos.grupo(i + 1), "aria-current": i === pagina }, i)) }),
      /* @__PURE__ */ jsx3("button", { type: "button", className: "olp-ld-seta", onClick: () => irPara(pagina + 1), disabled: pagina === paginas - 1, "aria-label": fixos.mais, children: /* @__PURE__ */ jsx3(ChevronRight, { size: 22 }) })
    ] })
  ] });
}
function AvaliacoesGoogleLeader({ google, fixos = textosFixosLeader("pt") }) {
  const itens = google.avaliacoes;
  const Resumo = google.url ? "a" : "div";
  return /* @__PURE__ */ jsxs3(Fragment, { children: [
    google.nota > 0 && /* @__PURE__ */ jsxs3(Resumo, { ...google.url ? { href: google.url, target: "_blank", rel: "noopener noreferrer" } : {}, className: "olp-ld-google-resumo", children: [
      /* @__PURE__ */ jsx3(LogoGoogle, { size: 24 }),
      /* @__PURE__ */ jsx3("strong", { children: formatarNota(google.nota) }),
      /* @__PURE__ */ jsx3(Estrelas, { nota: google.nota, fixos }),
      google.total > 0 && /* @__PURE__ */ jsxs3("span", { children: [
        google.total.toLocaleString(fixos.lang),
        " ",
        fixos.total
      ] })
    ] }),
    /* @__PURE__ */ jsx3(Carrossel, { fixos, children: itens.map((a, i) => /* @__PURE__ */ jsxs3("div", { className: "olp-ld-depo", children: [
      /* @__PURE__ */ jsxs3("div", { className: "olp-ld-depo-autor", children: [
        /* @__PURE__ */ jsx3(FotoAutor, { avaliacao: a, size: 44 }),
        /* @__PURE__ */ jsxs3("div", { children: [
          /* @__PURE__ */ jsx3("strong", { children: a.autor }),
          a.quando && /* @__PURE__ */ jsx3("span", { children: a.quando })
        ] }),
        /* @__PURE__ */ jsx3(LogoGoogle, { size: 20 })
      ] }),
      /* @__PURE__ */ jsx3(Estrelas, { nota: a.nota, fixos }),
      /* @__PURE__ */ jsx3("p", { className: "olp-ld-depo-texto", children: a.texto }),
      a.url && /* @__PURE__ */ jsx3("a", { href: a.url, target: "_blank", rel: "noopener noreferrer", className: "olp-ld-depo-link", children: fixos.ler })
    ] }, i)) }),
    google.url && /* @__PURE__ */ jsx3("div", { className: "olp-ld-google-todas", children: /* @__PURE__ */ jsx3("a", { href: google.url, target: "_blank", rel: "noopener noreferrer", className: "olp-ld-link", children: fixos.todas }) })
  ] });
}
function avaliacoesCopiadas(c, depoimentos, fixos = textosFixosLeader("pt")) {
  const numero = (v) => Number(String(v ?? "").replace(/[^\d,.]/g, "").replace(/\.(?=\d{3})/g, "").replace(",", ".")) || 0;
  return {
    nota: numero(c.google_nota),
    total: Math.round(numero(c.google_total)),
    url: (c.google_url || "").trim() || null,
    avaliacoes: depoimentos.map((d) => ({ autor: d.nome || fixos.cliente, foto_url: d.foto_url, nota: Number(d.nota) || 5, texto: d.texto, quando: "", url: null }))
  };
}
var lista = (valor, padrao2) => Array.isArray(valor) && valor.length > 0 ? valor : padrao2;
var temTexto = (v) => typeof v === "string" ? v.trim() !== "" : Boolean(v);
function LeaderRender({ conteudo, conteudoOriginal, onLead, FormularioLead: FormularioLead2 }) {
  useFontesLeader();
  const c = conteudo || {};
  const fixos = textosFixosLeader(c.idioma);
  const escura = hexParaRgb(c.cor_escura) ? c.cor_escura : LEADER_COR_ESCURA;
  const destaque = hexParaRgb(c.cor_destaque) ? c.cor_destaque : LEADER_COR_DESTAQUE;
  const degrade = Number.isFinite(Number(c.degrade_largura)) && c.degrade_largura !== "" && c.degrade_largura != null ? Number(c.degrade_largura) : LEADER_DEGRADE_PADRAO;
  const numero = numeroWhatsApp(c.whatsapp_numero);
  const wpp = numero ? linkWhatsApp(numero, c.whatsapp_mensagem) : null;
  const textoBotao = c.botao_texto;
  const servicos = lista(c.servicos, LEADER_SERVICOS_PADRAO).slice(0, 4);
  const passos = lista(c.passos, LEADER_PASSOS_PADRAO);
  const faq = lista(c.faq, LEADER_FAQ_PADRAO).filter((f) => temTexto(f?.pergunta));
  const todosDepoimentos = (Array.isArray(c.depoimentos) ? c.depoimentos : []).filter((d) => temTexto(d?.texto));
  const depoimentos = todosDepoimentos.slice(0, 3);
  const rodapeItens = lista(c.rodape_itens, LEADER_RODAPE_ITENS_PADRAO).filter(temTexto);
  const galeria = [c.galeria_1, c.galeria_2, c.galeria_3];
  const googleAoVivo = useAvaliacoesGoogle(c.prova_google === "sim");
  const copiadas = (c.prova_google === "copiadas" || c.prova_google === "sim") && todosDepoimentos.length > 0 ? avaliacoesCopiadas(c, todosDepoimentos, fixos) : null;
  const destaqueTexto = misturar(destaque, escura, 0.18);
  const estiloRaiz = {
    "--ld-escura": escura,
    "--ld-destaque": destaque,
    "--ld-destaque-texto": destaqueTexto,
    "--ld-texto": "#374151",
    "--ld-btn": `linear-gradient(90deg, ${destaque} 0%, ${misturar(destaque, "#000000", 0.48)} 100%)`,
    "--ld-caixa": `linear-gradient(90deg, ${escura} 0%, ${misturar(escura, "#1D3FD1", 0.35)} 100%)`
  };
  function irParaContato(e) {
    const raiz = e.currentTarget.closest(".olp-ld");
    const alvo = raiz?.querySelector('[data-secao="contato"]');
    if (!alvo) return;
    const menu = document.querySelector(".otica-lp-menu");
    const alturaMenu = menu && getComputedStyle(menu).position === "sticky" ? menu.offsetHeight : 0;
    rolarSuaveAte(alvo, { folga: 16 + alturaMenu });
  }
  const local = { coordenadas: lerCoordenadas(c.loja_coordenadas), nome: (c.loja_nome || "").trim(), endereco: (c.endereco_texto || "").trim() };
  const urlUber = linkUber({ ...local, endereco: [local.endereco, (c.endereco_complemento || "").trim()].filter(Boolean).join(" \u2013 ") });
  const urlRotas = linkRotasMaps(local);
  const urlMapa = linkMapaEmbutido(local);
  const acaoPrincipal = /* @__PURE__ */ jsx3(BotaoAcao, { texto: textoBotao, wpp, irParaContato });
  return /* @__PURE__ */ jsxs3("div", { lang: fixos.lang, className: "olp-ld", style: estiloRaiz, children: [
    /* @__PURE__ */ jsx3("style", { children: CSS }),
    /* @__PURE__ */ jsxs3(
      BannerDegrade,
      {
        secao: "hero",
        className: "olp-ld-hero",
        fundo: escura,
        imagem: c.hero_imagem,
        degrade,
        alturaDesk: "660px",
        alturaTab: "540px",
        larguraFotoDesk: "62%",
        larguraFotoTab: "58%",
        larguraTextoDesk: "640px",
        larguraTextoTab: "62%",
        children: [
          c.hero_logo && /* @__PURE__ */ jsx3("img", { src: c.hero_logo, alt: "", className: "olp-ld-logo", "data-cor": c.hero_logo_cor, "data-celular": c.hero_logo_celular }),
          /* @__PURE__ */ jsx3("p", { className: "olp-ld-selo", children: c.hero_selo }),
          /* @__PURE__ */ jsx3(Titulo, { como: "h1", className: "olp-ld-h1", texto: c.hero_titulo, destaque: c.hero_titulo_destaque }),
          /* @__PURE__ */ jsx3("p", { className: "olp-ld-corpo", style: { color: "rgba(255,255,255,.92)", marginTop: 20, maxWidth: 520 }, children: c.hero_texto }),
          /* @__PURE__ */ jsxs3("div", { className: "olp-ld-acoes", children: [
            acaoPrincipal,
            c.hero_link_url ? /* @__PURE__ */ jsx3("a", { href: c.hero_link_url, target: "_blank", rel: "noopener noreferrer", className: "olp-ld-link", children: c.hero_link_texto }) : /* @__PURE__ */ jsx3("button", { type: "button", onClick: irParaContato, className: "olp-ld-link", children: c.hero_link_texto })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsx3("section", { "data-secao": "problema", className: "olp-ld-sec olp-ld-claro", children: /* @__PURE__ */ jsxs3("div", { className: "olp-ld-wrap olp-ld-duo", children: [
      /* @__PURE__ */ jsx3(Imagem, { src: c.problema_imagem, className: "olp-ld-duo-img" }),
      /* @__PURE__ */ jsxs3("div", { className: "olp-ld-duo-texto", children: [
        /* @__PURE__ */ jsx3("p", { className: "olp-ld-selo", children: c.problema_selo }),
        /* @__PURE__ */ jsx3(Titulo, { className: "olp-ld-h2", texto: c.problema_titulo, destaque: c.problema_titulo_destaque }),
        /* @__PURE__ */ jsx3("p", { className: "olp-ld-corpo", style: { marginTop: 20 }, children: c.problema_texto }),
        c.problema_caixa_acao === "contato" ? /* @__PURE__ */ jsx3("div", { children: /* @__PURE__ */ jsxs3("button", { type: "button", onClick: irParaContato, className: "olp-ld-btn olp-ld-caixa-btn", children: [
          c.problema_caixa,
          /* @__PURE__ */ jsx3(ArrowRight, {})
        ] }) }) : /* @__PURE__ */ jsx3("p", { className: "olp-ld-caixa", children: c.problema_caixa })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs3(
      BannerDegrade,
      {
        secao: "solucao",
        fundo: "#FFFFFF",
        imagem: c.solucao_imagem,
        degrade,
        alturaDesk: "680px",
        alturaTab: "560px",
        larguraFotoDesk: "58%",
        larguraFotoTab: "50%",
        larguraTextoDesk: "470px",
        larguraTextoTab: "48%",
        children: [
          /* @__PURE__ */ jsx3("p", { className: "olp-ld-selo", children: c.solucao_selo }),
          /* @__PURE__ */ jsx3(Titulo, { className: "olp-ld-h2", texto: c.solucao_titulo, destaque: c.solucao_titulo_destaque }),
          /* @__PURE__ */ jsx3("p", { className: "olp-ld-corpo", style: { marginTop: 20 }, children: c.solucao_texto })
        ]
      }
    ),
    /* @__PURE__ */ jsx3("section", { "data-secao": "servicos", className: "olp-ld-sec olp-ld-claro", children: /* @__PURE__ */ jsxs3("div", { className: "olp-ld-wrap", children: [
      /* @__PURE__ */ jsxs3("div", { className: "olp-ld-centro", children: [
        /* @__PURE__ */ jsx3("p", { className: "olp-ld-selo", children: c.servicos_selo }),
        /* @__PURE__ */ jsx3(Titulo, { className: "olp-ld-h2", texto: c.servicos_titulo, destaque: c.servicos_titulo_destaque })
      ] }),
      /* @__PURE__ */ jsx3("div", { className: "olp-ld-cards", "data-n": servicos.length, children: servicos.map((s, i) => /* @__PURE__ */ jsxs3("div", { className: "olp-ld-card", children: [
        /* @__PURE__ */ jsx3("div", { className: "olp-ld-icone", children: /* @__PURE__ */ jsx3(IconeItem, { item: s, Padrao: LEADER_SERVICOS_ICONES[i % LEADER_SERVICOS_ICONES.length], size: 24 }) }),
        /* @__PURE__ */ jsx3("h3", { children: s.titulo }),
        s.descricao && /* @__PURE__ */ jsx3("p", { children: s.descricao })
      ] }, i)) }),
      /* @__PURE__ */ jsxs3("div", { className: "olp-ld-faixa", children: [
        /* @__PURE__ */ jsxs3("div", { children: [
          /* @__PURE__ */ jsx3("h3", { children: c.faixa_titulo }),
          /* @__PURE__ */ jsx3("p", { children: c.faixa_texto })
        ] }),
        /* @__PURE__ */ jsx3("div", { className: "olp-ld-acoes", children: acaoPrincipal })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx3("section", { "data-secao": "como_funciona", className: "olp-ld-sec", children: /* @__PURE__ */ jsxs3("div", { className: "olp-ld-wrap", children: [
      /* @__PURE__ */ jsxs3("div", { className: "olp-ld-centro", children: [
        /* @__PURE__ */ jsx3("p", { className: "olp-ld-selo", children: c.passos_selo }),
        /* @__PURE__ */ jsx3(Titulo, { className: "olp-ld-h2", texto: c.passos_titulo, destaque: c.passos_titulo_destaque })
      ] }),
      /* @__PURE__ */ jsx3("div", { className: "olp-ld-passos", children: passos.map((p, i) => /* @__PURE__ */ jsxs3("div", { className: "olp-ld-passo", children: [
        /* @__PURE__ */ jsxs3("div", { className: "olp-ld-passo-marca", children: [
          /* @__PURE__ */ jsx3("div", { className: "olp-ld-passo-bola", children: /* @__PURE__ */ jsx3(IconeItem, { item: p, Padrao: LEADER_PASSOS_ICONES[i % LEADER_PASSOS_ICONES.length], size: 22 }) }),
          i < passos.length - 1 && /* @__PURE__ */ jsx3("div", { className: "olp-ld-passo-linha" })
        ] }),
        /* @__PURE__ */ jsxs3("div", { className: "olp-ld-passo-corpo", children: [
          /* @__PURE__ */ jsx3("h3", { children: p.titulo }),
          p.descricao && /* @__PURE__ */ jsx3("p", { children: p.descricao })
        ] })
      ] }, i)) }),
      /* @__PURE__ */ jsx3("div", { className: "olp-ld-acoes", style: { justifyContent: "center" }, children: acaoPrincipal })
    ] }) }),
    /* @__PURE__ */ jsx3("section", { "data-secao": "galeria", className: "olp-ld-sec olp-ld-claro", children: /* @__PURE__ */ jsx3("div", { className: "olp-ld-galeria", style: { maxWidth: 1180, margin: "0 auto" }, children: galeria.map((src, i) => /* @__PURE__ */ jsx3(Imagem, { src }, i)) }) }),
    /* @__PURE__ */ jsx3("section", { "data-secao": "prova_social", className: "olp-ld-sec olp-ld-escuro", children: /* @__PURE__ */ jsxs3("div", { className: "olp-ld-wrap olp-ld-centro", children: [
      /* @__PURE__ */ jsx3("p", { className: "olp-ld-selo", children: c.prova_selo }),
      /* @__PURE__ */ jsx3(Titulo, { className: "olp-ld-h2", texto: c.prova_titulo, destaque: c.prova_titulo_destaque }),
      /* @__PURE__ */ jsx3("p", { className: "olp-ld-corpo", style: { marginTop: 20, maxWidth: 680, marginLeft: "auto", marginRight: "auto" }, children: c.prova_texto }),
      googleAoVivo ? /* @__PURE__ */ jsx3(AvaliacoesGoogleLeader, { google: googleAoVivo, fixos }) : copiadas ? /* @__PURE__ */ jsx3(AvaliacoesGoogleLeader, { google: copiadas, fixos }) : depoimentos.length > 0 && /* @__PURE__ */ jsx3("div", { className: "olp-ld-depos", "data-n": depoimentos.length, children: depoimentos.map((d, i) => /* @__PURE__ */ jsxs3("div", { className: "olp-ld-depo", children: [
        /* @__PURE__ */ jsx3("div", { className: "olp-ld-estrelas", children: Array.from({ length: 5 }).map((_, j) => /* @__PURE__ */ jsx3(Star, { size: 18, fill: "currentColor" }, j)) }),
        /* @__PURE__ */ jsx3("p", { children: d.texto }),
        d.nome && /* @__PURE__ */ jsx3("strong", { children: d.nome })
      ] }, i)) })
    ] }) }),
    /* @__PURE__ */ jsx3("section", { "data-secao": "faq", className: "olp-ld-sec olp-ld-claro", children: /* @__PURE__ */ jsxs3("div", { className: "olp-ld-wrap", children: [
      /* @__PURE__ */ jsxs3("div", { className: "olp-ld-centro", children: [
        /* @__PURE__ */ jsx3("p", { className: "olp-ld-selo", children: c.faq_selo }),
        /* @__PURE__ */ jsx3(Titulo, { className: "olp-ld-h2", texto: c.faq_titulo, destaque: c.faq_titulo_destaque })
      ] }),
      /* @__PURE__ */ jsx3("div", { className: "olp-ld-faq", children: faq.map((f, i) => /* @__PURE__ */ jsx3(ItemFaq, { item: f }, i)) })
    ] }) }),
    /* @__PURE__ */ jsx3("section", { "data-secao": "contato", "data-mapa": urlMapa ? "1" : void 0, className: "olp-ld-sec olp-ld-contato", style: { paddingBottom: 0 }, children: /* @__PURE__ */ jsxs3("div", { className: "olp-ld-wrap olp-ld-duo", style: { alignItems: urlMapa ? "center" : "end" }, children: [
      /* @__PURE__ */ jsxs3("div", { className: "olp-ld-duo-texto", style: { alignSelf: "center", paddingBottom: urlMapa ? 0 : 40 }, children: [
        /* @__PURE__ */ jsx3("p", { className: "olp-ld-selo", children: c.contato_selo }),
        /* @__PURE__ */ jsx3(Titulo, { className: "olp-ld-h2", texto: c.contato_titulo, destaque: c.contato_titulo_destaque }),
        /* @__PURE__ */ jsx3("p", { className: "olp-ld-corpo", style: { marginTop: 20 }, children: c.contato_texto }),
        wpp ? /* @__PURE__ */ jsx3("div", { className: "olp-ld-acoes", children: acaoPrincipal }) : /* @__PURE__ */ jsx3("div", { className: "olp-ld-form", children: /* @__PURE__ */ jsx3(FormularioLead2, { ctaTexto: conteudoOriginal?.botao_texto || "Quero ser atendido", onLead }) }),
        (urlUber || urlRotas) && /* @__PURE__ */ jsxs3("div", { className: "olp-ld-chegar", children: [
          urlUber && /* @__PURE__ */ jsxs3("a", { href: urlUber, target: "_blank", rel: "noopener noreferrer", className: "olp-ld-uber", children: [
            /* @__PURE__ */ jsx3(Car, {}),
            c.uber_texto
          ] }),
          urlRotas && /* @__PURE__ */ jsxs3("a", { href: urlRotas, target: "_blank", rel: "noopener noreferrer", className: "olp-ld-maps", children: [
            /* @__PURE__ */ jsx3(Navigation, {}),
            c.rotas_texto
          ] })
        ] }),
        temTexto(c.endereco_texto) && /* @__PURE__ */ jsx3("div", { children: /* @__PURE__ */ jsxs3("a", { href: c.endereco_url || urlRotas, target: "_blank", rel: "noopener noreferrer", className: "olp-ld-endereco", children: [
          /* @__PURE__ */ jsx3(MapPin, { size: 20 }),
          /* @__PURE__ */ jsxs3("span", { children: [
            local.nome && /* @__PURE__ */ jsxs3(Fragment, { children: [
              /* @__PURE__ */ jsx3("strong", { children: local.nome }),
              " \xB7 "
            ] }),
            c.endereco_texto,
            temTexto(c.endereco_complemento) && /* @__PURE__ */ jsxs3(Fragment, { children: [
              " \xB7 ",
              /* @__PURE__ */ jsx3("strong", { children: c.endereco_complemento })
            ] })
          ] })
        ] }) })
      ] }),
      urlMapa ? /* @__PURE__ */ jsx3(
        "iframe",
        {
          src: urlMapa,
          title: `${fixos.mapa}: ${local.nome || local.endereco}`,
          className: "olp-ld-mapa",
          loading: "lazy",
          referrerPolicy: "no-referrer-when-downgrade",
          allowFullScreen: true
        }
      ) : /* @__PURE__ */ jsx3(Imagem, { src: c.contato_imagem, className: "olp-ld-contato-img" })
    ] }) }),
    /* @__PURE__ */ jsxs3("footer", { "data-secao": "rodape", children: [
      /* @__PURE__ */ jsx3("div", { className: "olp-ld-escuro olp-ld-rodape", children: /* @__PURE__ */ jsxs3("div", { className: "olp-ld-wrap", children: [
        /* @__PURE__ */ jsx3("h3", { children: c.rodape_titulo }),
        rodapeItens.length > 0 && /* @__PURE__ */ jsx3("ul", { children: rodapeItens.map((t, i) => /* @__PURE__ */ jsx3("li", { children: t }, i)) })
      ] }) }),
      /* @__PURE__ */ jsx3("p", { className: "olp-ld-copy", children: c.rodape_texto })
    ] })
  ] });
}
function LeaderCardPreview() {
  return /* @__PURE__ */ jsxs3("div", { className: "w-full h-24 rounded-lg border border-gray-200 overflow-hidden flex flex-col", children: [
    /* @__PURE__ */ jsxs3("div", { className: "relative h-12", style: { background: LEADER_COR_ESCURA }, children: [
      /* @__PURE__ */ jsx3("div", { className: "absolute inset-y-0 right-0 w-3/5 bg-slate-400" }),
      /* @__PURE__ */ jsx3("div", { className: "absolute inset-y-0 right-0 w-3/5", style: { background: `linear-gradient(90deg, ${LEADER_COR_ESCURA}, rgba(2,11,38,0))` } }),
      /* @__PURE__ */ jsx3("div", { className: "absolute left-2 top-2.5 h-1.5 w-12 rounded", style: { background: "#fff" } }),
      /* @__PURE__ */ jsx3("div", { className: "absolute left-2 top-5 h-1.5 w-9 rounded", style: { background: LEADER_COR_DESTAQUE } }),
      /* @__PURE__ */ jsx3("div", { className: "absolute left-2 bottom-2 h-2 w-10 rounded-full", style: { background: LEADER_COR_DESTAQUE } })
    ] }),
    /* @__PURE__ */ jsxs3("div", { className: "flex-1 bg-slate-50 p-1.5 flex gap-1", children: [
      /* @__PURE__ */ jsx3("div", { className: "flex-1 rounded bg-white border border-gray-200" }),
      /* @__PURE__ */ jsx3("div", { className: "flex-1 rounded bg-white border border-gray-200" }),
      /* @__PURE__ */ jsx3("div", { className: "flex-1 rounded bg-white border border-gray-200" })
    ] })
  ] });
}

// js/landing-pages/src/templates.jsx
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
var GREATS_FEATURES_PADRAO = [
  { titulo: "FEITOS \xC0 M\xC3O", descricao: "Produzidos com aten\xE7\xE3o aos m\xEDnimos detalhes, por artes\xE3os experientes." },
  { titulo: "MATERIAIS PREMIUM", descricao: "Usamos apenas materiais de alta qualidade, por dentro e por fora." },
  { titulo: "TROCA GR\xC1TIS", descricao: "Se n\xE3o servir perfeitamente, trocamos sem custo em at\xE9 21 dias." }
];
var GREATS_BLOCO_PADRAO = { titulo: "T\xEDtulo do bloco" };
var GREATS_DEPOIMENTOS_PADRAO = [
  { texto: "Atendimento incr\xEDvel e produto de alt\xEDssima qualidade.", nome: "Cliente satisfeito" },
  { texto: "Chegou r\xE1pido e \xE9 ainda melhor do que nas fotos.", nome: "Cliente satisfeito" }
];
var LANDING_PAGE_TEMPLATES = {
  simples: {
    nome: "Simples",
    descricao: "Hero + texto livre + CTA \u2014 ideal para uma oferta \xFAnica e direta.",
    secoes: [{ id: "hero", nome: "Topo (t\xEDtulo e imagem)" }, { id: "texto", nome: "Texto livre" }, { id: "formulario", nome: "Formul\xE1rio de contato" }],
    secaoContatoPadrao: "formulario",
    campos: [
      { chave: "titulo", label: "T\xEDtulo (hero)", tipo: "texto_curto", padrao: "T\xEDtulo da oferta", placeholder: "Ex: \xD3culos completo a partir de R$ 250" },
      { chave: "subtitulo", label: "Subt\xEDtulo", tipo: "texto_curto", placeholder: "Ex: Arma\xE7\xE3o + lente, com receita ou sem" },
      { chave: "imagem_url", label: "Imagem principal", tipo: "imagem" },
      { chave: "texto", label: "Texto livre", tipo: "texto_longo", placeholder: "Conte mais sobre a oferta..." },
      { chave: "cta_texto", label: "Texto do bot\xE3o", tipo: "texto_curto", padrao: "Quero saber mais", placeholder: "Ex: Quero garantir o meu" }
    ],
    Render: ({ conteudo, onLead }) => /* @__PURE__ */ jsxs4("div", { className: "max-w-lg mx-auto px-5 py-10 text-center", children: [
      /* @__PURE__ */ jsxs4("div", { "data-secao": "hero", children: [
        conteudo.imagem_url && /* @__PURE__ */ jsx4("img", { src: conteudo.imagem_url, alt: "", className: "w-full rounded-2xl mb-6 object-cover max-h-72" }),
        /* @__PURE__ */ jsx4("h1", { className: "text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-3", children: conteudo.titulo }),
        conteudo.subtitulo && /* @__PURE__ */ jsx4("p", { className: "text-lg sm:text-xl text-gray-700 leading-relaxed mb-5", children: conteudo.subtitulo })
      ] }),
      conteudo.texto && /* @__PURE__ */ jsx4("p", { "data-secao": "texto", className: "text-base sm:text-lg text-gray-800 leading-relaxed whitespace-pre-wrap mb-8", children: conteudo.texto }),
      /* @__PURE__ */ jsx4("div", { "data-secao": "formulario", children: /* @__PURE__ */ jsx4(FormularioLead, { ctaTexto: conteudo.cta_texto, onLead }) })
    ] })
  },
  promocao: {
    nome: "Promo\xE7\xE3o",
    descricao: "Hero + imagem de produto + lista de benef\xEDcios + CTA.",
    secoes: [{ id: "hero", nome: "Topo (t\xEDtulo e imagem)" }, { id: "beneficios", nome: "Benef\xEDcios" }, { id: "formulario", nome: "Formul\xE1rio de contato" }],
    secaoContatoPadrao: "formulario",
    cores: () => ({ destaque: "#8B5CF6" }),
    campos: [
      { chave: "titulo", label: "T\xEDtulo (hero)", tipo: "texto_curto", padrao: "T\xEDtulo da promo\xE7\xE3o", placeholder: "Ex: Promo\xE7\xE3o de agosto" },
      { chave: "subtitulo", label: "Subt\xEDtulo", tipo: "texto_curto" },
      { chave: "imagem_url", label: "Imagem do produto", tipo: "imagem" },
      { chave: "beneficios", label: "Benef\xEDcios", tipo: "lista", placeholder: "Ex: Frete gr\xE1tis pra SC" },
      { chave: "cta_texto", label: "Texto do bot\xE3o", tipo: "texto_curto", padrao: "Quero saber mais", placeholder: "Ex: Quero aproveitar" }
    ],
    Render: ({ conteudo, onLead }) => /* @__PURE__ */ jsxs4("div", { className: "max-w-lg mx-auto px-5 py-10", children: [
      /* @__PURE__ */ jsxs4("div", { "data-secao": "hero", className: "text-center mb-6", children: [
        conteudo.imagem_url && /* @__PURE__ */ jsx4("img", { src: conteudo.imagem_url, alt: "", className: "w-full rounded-2xl mb-6 object-cover max-h-72" }),
        /* @__PURE__ */ jsx4("h1", { className: "text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-3", children: conteudo.titulo }),
        conteudo.subtitulo && /* @__PURE__ */ jsx4("p", { className: "text-lg sm:text-xl text-gray-700 leading-relaxed", children: conteudo.subtitulo })
      ] }),
      Array.isArray(conteudo.beneficios) && conteudo.beneficios.length > 0 && /* @__PURE__ */ jsx4("ul", { "data-secao": "beneficios", className: "space-y-3 mb-8", children: conteudo.beneficios.filter(Boolean).map((b, i) => /* @__PURE__ */ jsxs4("li", { className: "flex items-start gap-3 text-base sm:text-lg text-gray-800 leading-snug", children: [
        /* @__PURE__ */ jsx4("span", { className: "mt-2 w-2 h-2 rounded-full bg-violet-500 shrink-0" }),
        b
      ] }, i)) }),
      /* @__PURE__ */ jsx4("div", { "data-secao": "formulario", children: /* @__PURE__ */ jsx4(FormularioLead, { ctaTexto: conteudo.cta_texto, onLead }) })
    ] })
  },
  agendar_consulta: {
    nome: "Agendar consulta",
    descricao: "Hero + CTA de WhatsApp + FAQ.",
    secoes: [{ id: "hero", nome: "Topo (t\xEDtulo e imagem)" }, { id: "contato", nome: "Bot\xE3o de WhatsApp / formul\xE1rio" }, { id: "faq", nome: "Perguntas frequentes" }],
    secaoContatoPadrao: "contato",
    cores: () => ({ principal: "#059669" }),
    campos: [
      { chave: "titulo", label: "T\xEDtulo (hero)", tipo: "texto_curto", padrao: "Agende sua consulta" },
      { chave: "subtitulo", label: "Subt\xEDtulo", tipo: "texto_curto" },
      { chave: "imagem_url", label: "Imagem principal", tipo: "imagem" },
      { chave: "whatsapp_numero", label: "N\xFAmero do WhatsApp (s\xF3 d\xEDgitos, com DDI)", tipo: "texto_curto", placeholder: "Ex: 5511999999999" },
      { chave: "whatsapp_mensagem", label: "Mensagem pr\xE9-preenchida do WhatsApp", tipo: "texto_curto", padrao: "Ol\xE1, quero agendar uma consulta" },
      // Sem `padrao` de propósito: o texto padrão muda com o WhatsApp preenchido ou não.
      { chave: "cta_texto", label: "Texto do bot\xE3o de WhatsApp", tipo: "texto_curto", placeholder: "Ex: Agendar pelo WhatsApp" },
      { chave: "faq", label: "Perguntas frequentes", tipo: "lista_faq" }
    ],
    Render: ({ conteudo, onLead }) => {
      const wppUrl = conteudo.whatsapp_numero ? `https://wa.me/${conteudo.whatsapp_numero}?text=${encodeURIComponent(conteudo.whatsapp_mensagem)}` : null;
      return /* @__PURE__ */ jsxs4("div", { className: "max-w-lg mx-auto px-5 py-10", children: [
        /* @__PURE__ */ jsxs4("div", { "data-secao": "hero", className: "text-center mb-6", children: [
          conteudo.imagem_url && /* @__PURE__ */ jsx4("img", { src: conteudo.imagem_url, alt: "", className: "w-full rounded-2xl mb-6 object-cover max-h-72" }),
          /* @__PURE__ */ jsx4("h1", { className: "text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-3", children: conteudo.titulo }),
          conteudo.subtitulo && /* @__PURE__ */ jsx4("p", { className: "text-lg sm:text-xl text-gray-700 leading-relaxed", children: conteudo.subtitulo })
        ] }),
        /* @__PURE__ */ jsx4("div", { "data-secao": "contato", children: wppUrl ? /* @__PURE__ */ jsxs4(
          "a",
          {
            href: wppUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white text-lg font-semibold py-4 rounded-xl transition-colors mb-8",
            children: [
              /* @__PURE__ */ jsx4(MessageCircle, { size: 22 }),
              conteudo.cta_texto || "Agendar pelo WhatsApp"
            ]
          }
        ) : /* @__PURE__ */ jsx4(FormularioLead, { ctaTexto: conteudo.cta_texto, onLead }) }),
        Array.isArray(conteudo.faq) && conteudo.faq.length > 0 && /* @__PURE__ */ jsx4("div", { "data-secao": "faq", className: "mt-8 space-y-5", children: conteudo.faq.filter((f) => f?.pergunta).map((f, i) => /* @__PURE__ */ jsxs4("div", { children: [
          /* @__PURE__ */ jsx4("p", { className: "text-base sm:text-lg font-semibold text-gray-900", children: f.pergunta }),
          /* @__PURE__ */ jsx4("p", { className: "text-base text-gray-700 leading-relaxed mt-1", children: f.resposta })
        ] }, i)) })
      ] });
    }
  },
  // Réplica fiel de layout/proporções/fonte de uma landing page de e-commerce
  // premium (referência: "Greats", marca de sapatos, estilo Unbounce) — só
  // conteúdo, fotos e paleta de cores são editáveis; a estrutura das seções
  // é fixa de propósito, pra nunca "errar" o resultado visual. Ver
  // CLAUDE.md do repo otica-compartilhado pro racional completo.
  greats: {
    nome: "Greats",
    descricao: "Layout premium de e-commerce (hero, mosaico de fotos, CTAs) \u2014 fiel a uma refer\xEAncia real.",
    secoes: [
      { id: "hero", nome: "Hero" },
      { id: "selos", nome: "Selos de confian\xE7a" },
      { id: "banner", nome: "Imagem de destaque" },
      { id: "mosaico_1", nome: "Mosaico 1" },
      { id: "faixa_cta", nome: "Faixa de CTA" },
      { id: "mosaico_2", nome: "Mosaico 2" },
      { id: "colecoes", nome: "Cole\xE7\xF5es (coluna 1 / coluna 2)" },
      { id: "depoimentos", nome: "Depoimentos" },
      { id: "rodape", nome: "Rodap\xE9" }
    ],
    secaoContatoPadrao: "faixa_cta",
    cores: (c) => ({ principal: c.cor_primaria || "#1E3A5F", destaque: c.cor_secundaria || "#E5B3A0" }),
    campos: [
      { chave: "cor_primaria", label: "Cor principal (t\xEDtulos, bot\xF5es)", tipo: "cor", padrao: "#1E3A5F" },
      { chave: "cor_secundaria", label: "Cor de destaque (se\xE7\xE3o feminino)", tipo: "cor", padrao: "#E5B3A0" },
      { chave: "selo_texto", label: "Selo no topo do hero", tipo: "texto_curto", padrao: "SUA MARCA", placeholder: "Ex: SUA MARCA" },
      { chave: "hero_imagem", label: "Imagem de fundo do hero", tipo: "imagem" },
      { chave: "hero_escurecimento", label: "Pel\xEDcula escura sobre a imagem do hero", tipo: "intensidade", min: 0, max: 80, passo: 5, padrao: 25, unidade: "%", rotuloMin: "Mais clara", rotuloMax: "Mais escura" },
      { chave: "hero_titulo", label: "T\xEDtulo do hero", tipo: "texto_curto", padrao: "T\xEDtulo de impacto para o seu produto", placeholder: "Ex: O QUE PROCURAR EM \xD3CULOS DE QUALIDADE" },
      { chave: "hero_cta_texto", label: "Texto do bot\xE3o do hero", tipo: "texto_curto", padrao: "SAIBA MAIS", placeholder: "Ex: VER COLE\xC7\xC3O" },
      { chave: "hero_cta_url", label: "Link do bot\xE3o do hero", tipo: "texto_curto", placeholder: "https://..." },
      { chave: "features", label: "Selos de confian\xE7a (3 itens)", tipo: "lista_features", padrao: GREATS_FEATURES_PADRAO, icones: GREATS_ICONES },
      { chave: "banner_imagem", label: "Imagem de destaque (detalhe do produto)", tipo: "imagem" },
      { chave: "banner_anotacao", label: "Legenda do detalhe", tipo: "texto_curto", placeholder: "Ex: ARMA\xC7\xC3O 100% ACETATO ITALIANO" },
      { chave: "bloco_1", label: "Bloco 1 (texto, com CTA)", tipo: "bloco", padrao: GREATS_BLOCO_PADRAO },
      { chave: "mosaico_1_imagem", label: "Imagem do mosaico 1 (superior direita)", tipo: "imagem" },
      { chave: "mosaico_2_imagem", label: "Imagem do mosaico 1 (inferior esquerda, maior)", tipo: "imagem" },
      { chave: "bloco_2", label: "Bloco 2 (texto, com CTA)", tipo: "bloco", padrao: GREATS_BLOCO_PADRAO },
      { chave: "bloco_3", label: "Bloco 3 (texto, sem CTA)", tipo: "bloco", padrao: GREATS_BLOCO_PADRAO, semCta: true },
      { chave: "cta2_imagem", label: "Imagem da faixa de CTA", tipo: "imagem" },
      { chave: "cta2_bloco", label: "Texto da faixa de CTA", tipo: "bloco", padrao: { titulo: "Confira nossa cole\xE7\xE3o", cta_texto: "VER COLE\xC7\xC3O" } },
      { chave: "bloco_4", label: "Bloco 4 (texto, sem CTA)", tipo: "bloco", padrao: GREATS_BLOCO_PADRAO, semCta: true },
      { chave: "mosaico_3_imagem", label: "Imagem do mosaico 2 (superior direita)", tipo: "imagem" },
      { chave: "mosaico_4_imagem", label: "Imagem do mosaico 2 (inferior esquerda)", tipo: "imagem" },
      { chave: "bloco_5", label: "Bloco 5 (texto, sem CTA)", tipo: "bloco", padrao: GREATS_BLOCO_PADRAO, semCta: true },
      { chave: "men_titulo", label: "T\xEDtulo coluna 1 (ex: MASCULINO)", tipo: "texto_curto", padrao: "MASCULINO", placeholder: "MASCULINO" },
      { chave: "men_cta_texto", label: "Texto do bot\xE3o \u2014 coluna 1", tipo: "texto_curto", padrao: "VER AGORA", placeholder: "VER COLE\xC7\xC3O" },
      { chave: "men_cta_url", label: "Link do bot\xE3o \u2014 coluna 1", tipo: "texto_curto" },
      { chave: "women_titulo", label: "T\xEDtulo coluna 2 (ex: FEMININO)", tipo: "texto_curto", padrao: "FEMININO", placeholder: "FEMININO" },
      { chave: "women_cta_texto", label: "Texto do bot\xE3o \u2014 coluna 2", tipo: "texto_curto", padrao: "VER AGORA", placeholder: "VER COLE\xC7\xC3O" },
      { chave: "women_cta_url", label: "Link do bot\xE3o \u2014 coluna 2", tipo: "texto_curto" },
      { chave: "depoimentos", label: "Depoimentos", tipo: "lista_depoimentos", padrao: GREATS_DEPOIMENTOS_PADRAO },
      { chave: "rodape_texto", label: "Texto do rodap\xE9", tipo: "texto_curto", padrao: `\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} Todos os direitos reservados.`, placeholder: "Ex: \xA9 2026 Sua marca. Todos os direitos reservados." }
    ],
    Render: ({ conteudo }) => /* @__PURE__ */ jsx4(GreatsRender, { conteudo })
  },
  // Ótica de bairro com banners em degradê (cor sólida ↔ foto da loja). Responsivo por
  // container query: a pré-visualização mostra celular/tablet/desktop de verdade
  // (`responsivoPorContainer`). Código em templateLeader.jsx.
  leader: {
    nome: "Leader",
    descricao: "\xD3tica de bairro: banners com degrad\xEA entre cor s\xF3lida e foto da loja, passo a passo, FAQ e WhatsApp.",
    responsivoPorContainer: true,
    secoes: [
      { id: "hero", nome: "Topo (banner com degrad\xEA)" },
      { id: "problema", nome: "O problema" },
      { id: "solucao", nome: "A solu\xE7\xE3o (banner com degrad\xEA)" },
      { id: "servicos", nome: "O que oferecemos" },
      { id: "como_funciona", nome: "Como funciona" },
      { id: "galeria", nome: "Fotos da loja" },
      { id: "prova_social", nome: "Prova social" },
      { id: "faq", nome: "D\xFAvidas frequentes" },
      { id: "contato", nome: "Venha nos visitar (contato)" },
      { id: "rodape", nome: "Rodap\xE9" }
    ],
    secaoContatoPadrao: "contato",
    cores: (c) => ({ principal: c.cor_escura || LEADER_COR_ESCURA, destaque: c.cor_destaque || LEADER_COR_DESTAQUE }),
    campos: [
      { chave: "cor_escura", label: "Cor escura (topo, rodap\xE9, t\xEDtulos)", tipo: "cor", padrao: LEADER_COR_ESCURA },
      { chave: "cor_destaque", label: "Cor de destaque (bot\xF5es, palavras em destaque)", tipo: "cor", padrao: LEADER_COR_DESTAQUE },
      { chave: "degrade_largura", label: "Largura do degrad\xEA entre a cor e a foto (banners)", tipo: "intensidade", min: 20, max: 80, passo: 5, padrao: 50, unidade: "%", rotuloMin: "Transi\xE7\xE3o curta", rotuloMax: "Transi\xE7\xE3o longa" },
      { chave: "whatsapp_numero", label: "WhatsApp dos bot\xF5es (com DDD)", tipo: "texto_curto", placeholder: "Ex: 11 99999-9999 \u2014 em branco, os bot\xF5es levam ao formul\xE1rio" },
      { chave: "whatsapp_mensagem", label: "Mensagem pr\xE9-preenchida do WhatsApp", tipo: "texto_curto", padrao: LEADER_TEXTOS.whatsapp_mensagem, placeholder: "Ex: Ol\xE1! Vim pela p\xE1gina e gostaria de mais informa\xE7\xF5es." },
      { chave: "botao_texto", label: "Texto dos bot\xF5es", tipo: "texto_curto", padrao: LEADER_TEXTOS.botao_texto, padrao: LEADER_TEXTOS.botao_texto },
      {
        chave: "idioma",
        label: "Idioma da p\xE1gina",
        tipo: "opcoes",
        padrao: "pt",
        opcoes: LEADER_IDIOMAS,
        ajuda: "Traduz s\xF3 os textos fixos do modelo (avalia\xE7\xF5es do Google, setas, mapa). Os textos dos campos voc\xEA escreve no idioma escolhido."
      },
      { chave: "menu_cta_texto", label: "Bot\xE3o do menu do topo: texto s\xF3 nesta p\xE1gina", tipo: "texto_curto", placeholder: "Em branco = o texto das Configura\xE7\xF5es (ex: Contact us)" },
      { chave: "hero_imagem", label: "Topo: foto da loja (fica \xE0 direita, fundindo com a cor escura)", tipo: "imagem" },
      { chave: "hero_logo", label: "Topo: logo dentro do banner, acima da frase pequena (opcional, PNG com fundo transparente)", tipo: "imagem" },
      { chave: "hero_logo_cor", label: "Topo: cor do logo", tipo: "opcoes", padrao: "original", opcoes: [["original", "Cores originais"], ["branca", "Todo branco"]] },
      { chave: "hero_logo_celular", label: "Topo: logo no celular", tipo: "opcoes", padrao: "mostrar", opcoes: [["mostrar", "Mostrar"], ["ocultar", "Esconder (s\xF3 tablet e computador)"]] },
      { chave: "hero_selo", label: "Topo: frase pequena acima do t\xEDtulo", tipo: "texto_curto", padrao: LEADER_TEXTOS.hero_selo, placeholder: "Ex: \xD3TICA \u2014 \xD3CULOS DE GRAU, SOL E LENTES DE CONTATO" },
      { chave: "hero_titulo", label: "Topo: t\xEDtulo", tipo: "texto_curto", padrao: LEADER_TEXTOS.hero_titulo, placeholder: "Ex: Enxergue melhor ainda hoje." },
      { chave: "hero_titulo_destaque", label: "Topo: final do t\xEDtulo, na cor de destaque", tipo: "texto_curto", placeholder: "Ex: \xD3culos prontos em at\xE9 40 minutos." },
      { chave: "hero_texto", label: "Topo: texto", tipo: "texto_longo", padrao: LEADER_TEXTOS.hero_texto },
      { chave: "hero_link_texto", label: "Topo: link ao lado do bot\xE3o", tipo: "texto_curto", padrao: LEADER_TEXTOS.hero_link_texto, padrao: LEADER_TEXTOS.hero_link_texto },
      { chave: "hero_link_url", label: "Topo: endere\xE7o do link (ex: Google Maps). Em branco, rola at\xE9 o contato", tipo: "texto_curto", placeholder: "https://maps.google.com/..." },
      { chave: "problema_imagem", label: "O problema: imagem", tipo: "imagem" },
      { chave: "problema_selo", label: "O problema: frase pequena", tipo: "texto_curto", padrao: LEADER_TEXTOS.problema_selo, padrao: LEADER_TEXTOS.problema_selo },
      { chave: "problema_titulo", label: "O problema: t\xEDtulo", tipo: "texto_curto", padrao: LEADER_TEXTOS.problema_titulo },
      { chave: "problema_titulo_destaque", label: "O problema: final do t\xEDtulo em destaque", tipo: "texto_curto" },
      { chave: "problema_texto", label: "O problema: texto (linha em branco separa par\xE1grafos)", tipo: "texto_longo", padrao: LEADER_TEXTOS.problema_texto },
      { chave: "problema_caixa_acao", label: "O problema: elemento no fim do texto", tipo: "opcoes", padrao: "caixa", opcoes: [["caixa", "Caixa escura (s\xF3 texto)"], ["contato", "Bot\xE3o que leva ao contato"]] },
      { chave: "problema_caixa", label: "O problema: texto da caixa escura ou do bot\xE3o", tipo: "texto_curto", padrao: LEADER_TEXTOS.problema_caixa, placeholder: "Ex: Aqui \xE9 diferente. / Entrar em contato" },
      { chave: "solucao_imagem", label: "A solu\xE7\xE3o: foto (fica \xE0 direita, fundindo com o branco)", tipo: "imagem" },
      { chave: "solucao_selo", label: "A solu\xE7\xE3o: frase pequena", tipo: "texto_curto", padrao: LEADER_TEXTOS.solucao_selo, padrao: LEADER_TEXTOS.solucao_selo },
      { chave: "solucao_titulo", label: "A solu\xE7\xE3o: t\xEDtulo", tipo: "texto_curto", padrao: LEADER_TEXTOS.solucao_titulo },
      { chave: "solucao_titulo_destaque", label: "A solu\xE7\xE3o: final do t\xEDtulo em destaque", tipo: "texto_curto" },
      { chave: "solucao_texto", label: "A solu\xE7\xE3o: texto", tipo: "texto_longo", padrao: LEADER_TEXTOS.solucao_texto },
      { chave: "servicos_selo", label: "O que oferecemos: frase pequena", tipo: "texto_curto", padrao: LEADER_TEXTOS.servicos_selo, padrao: LEADER_TEXTOS.servicos_selo },
      { chave: "servicos_titulo", label: "O que oferecemos: t\xEDtulo", tipo: "texto_curto", padrao: LEADER_TEXTOS.servicos_titulo },
      { chave: "servicos_titulo_destaque", label: "O que oferecemos: final do t\xEDtulo em destaque", tipo: "texto_curto" },
      { chave: "servicos", label: "O que oferecemos: cart\xF5es (at\xE9 4)", tipo: "lista_features", padrao: LEADER_SERVICOS_PADRAO, icones: LEADER_SERVICOS_ICONES, placeholderTitulo: "Ex: \xD3culos de grau" },
      { chave: "faixa_titulo", label: "Faixa escura: t\xEDtulo", tipo: "texto_curto", padrao: LEADER_TEXTOS.faixa_titulo, placeholder: "Ex: Entrega expressa" },
      { chave: "faixa_texto", label: "Faixa escura: texto", tipo: "texto_curto", padrao: LEADER_TEXTOS.faixa_texto },
      { chave: "passos_selo", label: "Como funciona: frase pequena", tipo: "texto_curto", padrao: LEADER_TEXTOS.passos_selo, padrao: LEADER_TEXTOS.passos_selo },
      { chave: "passos_titulo", label: "Como funciona: t\xEDtulo", tipo: "texto_curto", padrao: LEADER_TEXTOS.passos_titulo },
      { chave: "passos_titulo_destaque", label: "Como funciona: final do t\xEDtulo em destaque", tipo: "texto_curto" },
      { chave: "passos", label: "Como funciona: etapas", tipo: "lista_features", padrao: LEADER_PASSOS_PADRAO, icones: LEADER_PASSOS_ICONES, placeholderTitulo: "Ex: Escolha da arma\xE7\xE3o" },
      { chave: "galeria_1", label: "Fotos da loja: 1", tipo: "imagem" },
      { chave: "galeria_2", label: "Fotos da loja: 2", tipo: "imagem" },
      { chave: "galeria_3", label: "Fotos da loja: 3", tipo: "imagem" },
      { chave: "prova_selo", label: "Prova social: frase pequena", tipo: "texto_curto", padrao: LEADER_TEXTOS.prova_selo, padrao: LEADER_TEXTOS.prova_selo },
      { chave: "prova_titulo", label: "Prova social: t\xEDtulo", tipo: "texto_curto", padrao: LEADER_TEXTOS.prova_titulo },
      { chave: "prova_titulo_destaque", label: "Prova social: final do t\xEDtulo em destaque", tipo: "texto_curto" },
      { chave: "prova_texto", label: "Prova social: texto", tipo: "texto_longo", padrao: LEADER_TEXTOS.prova_texto },
      {
        chave: "prova_google",
        label: "Prova social: estilo dos depoimentos",
        tipo: "opcoes",
        padrao: "nao",
        opcoes: [["nao", "Depoimentos simples"], ["copiadas", "Avalia\xE7\xF5es copiadas do Google"], ["sim", "Avalia\xE7\xF5es do Google ao vivo"]],
        ajuda: "Copiadas: os depoimentos abaixo no visual do Google (com foto, nota e link para a ficha). Ao vivo: busca no Google (Configura\xE7\xF5es \u2192 Avalia\xE7\xF5es do Google, precisa da chave da API); se o Google n\xE3o responder, mostra as copiadas."
      },
      { chave: "google_nota", label: "Prova social: nota no Google (para o selo)", tipo: "texto_curto", placeholder: "Ex: 5,0" },
      { chave: "google_total", label: "Prova social: total de avalia\xE7\xF5es no Google", tipo: "texto_curto", placeholder: "Ex: 178" },
      { chave: "google_url", label: 'Prova social: link da ficha no Google (bot\xE3o "Ver todas")', tipo: "texto_curto", placeholder: "https://share.google/..." },
      { chave: "depoimentos", label: "Prova social: depoimentos (simples: at\xE9 3; copiadas do Google: at\xE9 6)", tipo: "lista_depoimentos", comFoto: true },
      { chave: "faq_selo", label: "D\xFAvidas: frase pequena", tipo: "texto_curto", padrao: LEADER_TEXTOS.faq_selo, padrao: LEADER_TEXTOS.faq_selo },
      { chave: "faq_titulo", label: "D\xFAvidas: t\xEDtulo", tipo: "texto_curto", padrao: LEADER_TEXTOS.faq_titulo },
      { chave: "faq_titulo_destaque", label: "D\xFAvidas: final do t\xEDtulo em destaque", tipo: "texto_curto" },
      { chave: "faq", label: "D\xFAvidas: perguntas e respostas", tipo: "lista_faq", padrao: LEADER_FAQ_PADRAO },
      { chave: "contato_imagem", label: "Contato: imagem (PNG sem fundo fica melhor; n\xE3o aparece quando h\xE1 endere\xE7o, que vira mapa)", tipo: "imagem" },
      { chave: "contato_selo", label: "Contato: frase pequena", tipo: "texto_curto", padrao: LEADER_TEXTOS.contato_selo, padrao: LEADER_TEXTOS.contato_selo },
      { chave: "contato_titulo", label: "Contato: t\xEDtulo", tipo: "texto_curto", padrao: LEADER_TEXTOS.contato_titulo },
      { chave: "contato_titulo_destaque", label: "Contato: final do t\xEDtulo em destaque", tipo: "texto_curto" },
      { chave: "contato_texto", label: "Contato: texto", tipo: "texto_longo", padrao: LEADER_TEXTOS.contato_texto },
      { chave: "endereco_texto", label: "Como chegar: endere\xE7o da loja (com o endere\xE7o, a imagem vira um mapa e aparece o bot\xE3o de rotas)", tipo: "texto_curto", placeholder: "Ex: Rua das Flores, 123 \u2013 Centro, Cidade/UF" },
      { chave: "endereco_complemento", label: "Como chegar: complemento, ao lado do endere\xE7o (n\xE3o entra na busca do mapa)", tipo: "texto_curto", placeholder: "Ex: Loja 91" },
      { chave: "loja_nome", label: "Como chegar: nome do local (ajuda o Google Maps a achar a loja)", tipo: "texto_curto", placeholder: "Ex: Shopping Centro" },
      { chave: "loja_coordenadas", label: "Como chegar: coordenadas, para o bot\xE3o do Uber (Google Maps \u2192 clique direito no local \u2192 copie os n\xFAmeros)", tipo: "texto_curto", placeholder: "Ex: -27.5988, -48.6082" },
      { chave: "uber_texto", label: "Como chegar: texto do bot\xE3o do Uber", tipo: "texto_curto", padrao: LEADER_TEXTOS.uber_texto },
      { chave: "rotas_texto", label: "Como chegar: texto do bot\xE3o de rotas", tipo: "texto_curto", padrao: LEADER_TEXTOS.rotas_texto },
      { chave: "endereco_url", label: "Como chegar: link do endere\xE7o (opcional; em branco, abre as rotas)", tipo: "texto_curto", placeholder: "https://maps.google.com/..." },
      { chave: "rodape_titulo", label: "Rodap\xE9: nome da \xF3tica", tipo: "texto_curto", padrao: LEADER_TEXTOS.rodape_titulo },
      { chave: "rodape_itens", label: "Rodap\xE9: diferenciais", tipo: "lista", padrao: LEADER_RODAPE_ITENS_PADRAO, placeholder: "Ex: P\xF3s-venda garantido" },
      { chave: "rodape_texto", label: "Rodap\xE9: texto da faixa final", tipo: "texto_curto", padrao: LEADER_TEXTOS.rodape_texto, placeholder: "Ex: \xA9 2026 Sua \xF3tica. Todos os direitos reservados." }
    ],
    Render: (props) => /* @__PURE__ */ jsx4(LeaderRender, { ...props, FormularioLead })
  }
};
var TIPOS_TEXTO = /* @__PURE__ */ new Set(["texto_curto", "texto_longo"]);
var vazio = (v) => v === void 0 || v === null || v === "";
function aplicarPadroes(campos, conteudo) {
  const c = { ...conteudo || {} };
  for (const campo of campos || []) {
    if (campo.padrao === void 0) continue;
    if (TIPOS_TEXTO.has(campo.tipo)) {
      if (vazio(c[campo.chave])) c[campo.chave] = campo.padrao;
    } else if (campo.tipo === "opcoes") {
      if (!campo.opcoes.some(([v]) => v === c[campo.chave])) c[campo.chave] = campo.padrao;
    } else if (campo.tipo === "bloco") {
      const bloco = { ...c[campo.chave] || {} };
      for (const [k, v] of Object.entries(campo.padrao)) if (vazio(bloco[k])) bloco[k] = v;
      c[campo.chave] = bloco;
    }
  }
  return c;
}
for (const t of Object.values(LANDING_PAGE_TEMPLATES)) {
  const RenderTemplate = t.Render;
  t.Render = ({ conteudo, ...resto }) => /* @__PURE__ */ jsx4(RenderTemplate, { ...resto, conteudo: aplicarPadroes(t.campos, conteudo), conteudoOriginal: conteudo || {} });
}
function secaoContatoDaPagina(templateId, conteudo) {
  const t = LANDING_PAGE_TEMPLATES[templateId];
  if (!t) return null;
  const escolhida = conteudo?.secao_contato;
  return t.secoes?.some((s) => s.id === escolhida) ? escolhida : t.secaoContatoPadrao;
}
var COR_PADRAO_PAGINA = "#111827";
function coresDaPagina(templateId, conteudo) {
  const t = LANDING_PAGE_TEMPLATES[templateId];
  const cores = t?.cores ? t.cores(conteudo || {}) : {};
  return { principal: cores.principal || COR_PADRAO_PAGINA, destaque: cores.destaque || cores.principal || COR_PADRAO_PAGINA };
}
var TEMPLATE_LIST = Object.entries(LANDING_PAGE_TEMPLATES).map(([id, t]) => ({
  id,
  nome: t.nome,
  descricao: t.descricao
}));
function TemplateCardPreview({ templateId }) {
  if (templateId === "agendar_consulta") {
    return /* @__PURE__ */ jsxs4("div", { className: "w-full h-24 rounded-lg bg-gray-50 border border-gray-200 p-2 flex flex-col gap-1.5", children: [
      /* @__PURE__ */ jsx4("div", { className: "h-6 rounded bg-gray-200 flex items-center justify-center", children: /* @__PURE__ */ jsx4(ImageIcon2, { size: 12, className: "text-gray-400" }) }),
      /* @__PURE__ */ jsx4("div", { className: "h-2 w-3/4 rounded bg-gray-300" }),
      /* @__PURE__ */ jsx4("div", { className: "h-4 rounded bg-emerald-200 mt-auto" })
    ] });
  }
  if (templateId === "leader") return /* @__PURE__ */ jsx4(LeaderCardPreview, {});
  if (templateId === "greats") {
    return /* @__PURE__ */ jsxs4("div", { className: "w-full h-24 rounded-lg bg-gray-50 border border-gray-200 p-1.5 flex flex-col gap-1", children: [
      /* @__PURE__ */ jsx4("div", { className: "h-9 rounded bg-slate-700 flex items-center justify-center", children: /* @__PURE__ */ jsx4(ImageIcon2, { size: 12, className: "text-slate-300" }) }),
      /* @__PURE__ */ jsxs4("div", { className: "flex gap-1 flex-1", children: [
        /* @__PURE__ */ jsx4("div", { className: "flex-1 rounded bg-white border border-gray-200" }),
        /* @__PURE__ */ jsx4("div", { className: "flex-1 rounded bg-gray-200" })
      ] }),
      /* @__PURE__ */ jsxs4("div", { className: "flex gap-1", children: [
        /* @__PURE__ */ jsx4("div", { className: "flex-1 h-2.5 rounded bg-slate-700" }),
        /* @__PURE__ */ jsx4("div", { className: "flex-1 h-2.5 rounded", style: { background: "#E5B3A0" } })
      ] })
    ] });
  }
  if (templateId === "promocao") {
    return /* @__PURE__ */ jsxs4("div", { className: "w-full h-24 rounded-lg bg-gray-50 border border-gray-200 p-2 flex flex-col gap-1.5", children: [
      /* @__PURE__ */ jsx4("div", { className: "h-8 rounded bg-gray-200 flex items-center justify-center", children: /* @__PURE__ */ jsx4(ImageIcon2, { size: 14, className: "text-gray-400" }) }),
      /* @__PURE__ */ jsx4("div", { className: "h-1.5 w-full rounded bg-gray-300" }),
      /* @__PURE__ */ jsx4("div", { className: "h-1.5 w-2/3 rounded bg-gray-300" }),
      /* @__PURE__ */ jsx4("div", { className: "h-3 rounded bg-violet-200 mt-auto" })
    ] });
  }
  return /* @__PURE__ */ jsxs4("div", { className: "w-full h-24 rounded-lg bg-gray-50 border border-gray-200 p-2 flex flex-col gap-1.5", children: [
    /* @__PURE__ */ jsx4("div", { className: "h-2 w-3/4 rounded bg-gray-300 mx-auto" }),
    /* @__PURE__ */ jsx4("div", { className: "h-1.5 w-full rounded bg-gray-200" }),
    /* @__PURE__ */ jsx4("div", { className: "h-1.5 w-5/6 rounded bg-gray-200" }),
    /* @__PURE__ */ jsx4("div", { className: "h-4 rounded bg-gray-300 mt-auto" })
  ] });
}
function FormularioLead({ ctaTexto, onLead }) {
  if (!onLead) {
    return /* @__PURE__ */ jsxs4("div", { className: "bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-2", children: [
      /* @__PURE__ */ jsx4("div", { className: "h-12 rounded-lg bg-white border border-gray-300" }),
      /* @__PURE__ */ jsx4("div", { className: "h-12 rounded-lg bg-white border border-gray-300" }),
      /* @__PURE__ */ jsx4("div", { className: "h-12 rounded-lg bg-gray-800 flex items-center justify-center text-white text-base font-semibold", children: ctaTexto || "Quero saber mais" })
    ] });
  }
  return /* @__PURE__ */ jsx4(FormularioLeadInterativo, { ctaTexto, onLead });
}
function FormularioLeadInterativo({ ctaTexto, onLead }) {
  const TelefoneInput = getConfig().TelefoneInput || TelefoneInputSimples;
  const [nome, setNome] = useState3("");
  const [telefone, setTelefone] = useState3("");
  const [enviando, setEnviando] = useState3(false);
  const [enviado, setEnviado] = useState3(false);
  async function handleSubmit(e) {
    e.preventDefault();
    if (!nome.trim() || !telefone) return;
    setEnviando(true);
    try {
      await onLead({ nome: nome.trim(), telefone });
      setEnviado(true);
    } finally {
      setEnviando(false);
    }
  }
  if (enviado) {
    return /* @__PURE__ */ jsx4("div", { className: "bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center text-base text-emerald-800 font-semibold", children: "Recebemos seus dados! Em breve entramos em contato. \u{1F60A}" });
  }
  return /* @__PURE__ */ jsxs4("form", { onSubmit: handleSubmit, className: "bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3", children: [
    /* @__PURE__ */ jsx4(
      "input",
      {
        value: nome,
        onChange: (e) => setNome(e.target.value),
        placeholder: "Seu nome",
        className: "w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500 bg-white",
        required: true
      }
    ),
    /* @__PURE__ */ jsx4(TelefoneInput, { value: telefone, onChange: setTelefone, placeholder: "Seu WhatsApp" }),
    /* @__PURE__ */ jsx4(
      "button",
      {
        type: "submit",
        disabled: enviando,
        className: "w-full bg-gray-900 hover:bg-gray-800 disabled:opacity-60 text-white font-semibold py-3.5 rounded-lg text-base transition-colors",
        children: enviando ? "Enviando..." : ctaTexto || "Quero saber mais"
      }
    )
  ] });
}
function TelefoneInputSimples({ value, onChange, placeholder }) {
  return /* @__PURE__ */ jsx4(
    "input",
    {
      type: "tel",
      inputMode: "tel",
      value,
      onChange: (e) => onChange(e.target.value),
      placeholder: placeholder || "(11) 99999-9999",
      className: "w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500 bg-white",
      required: true
    }
  );
}
var GREATS_FONT_HREF = "https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;1,600&display=swap";
var GREATS_FONT_STACK = "'Montserrat', ui-sans-serif, system-ui, sans-serif";
function useGreatsFont() {
  useEffect4(() => {
    if (document.querySelector(`link[href="${GREATS_FONT_HREF}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = GREATS_FONT_HREF;
    document.head.appendChild(link);
  }, []);
}
function GreatsImg({ src, className, alt = "" }) {
  if (src) return /* @__PURE__ */ jsx4("img", { src, alt, className });
  return /* @__PURE__ */ jsx4("div", { className: `${className} bg-gray-200 flex items-center justify-center`, children: /* @__PURE__ */ jsx4(ImageIcon2, { size: 28, className: "text-gray-400" }) });
}
function GreatsBotao({ texto, url, variante = "escuro", cor }) {
  if (!texto) return null;
  const claro = variante === "claro";
  return /* @__PURE__ */ jsx4(
    "a",
    {
      href: url || void 0,
      target: url ? "_blank" : void 0,
      rel: "noopener noreferrer",
      className: "inline-block px-7 py-3.5 text-sm sm:text-base font-bold tracking-wider uppercase text-center transition-opacity hover:opacity-90",
      style: claro ? { background: "#fff", color: cor } : { background: cor, color: "#fff" },
      children: texto
    }
  );
}
function GreatsBloco({ bloco, corPrimaria, fundo = "branco", className = "" }) {
  const v = bloco || {};
  const escuro = fundo === "escuro";
  return /* @__PURE__ */ jsxs4(
    "div",
    {
      className: `flex flex-col justify-center gap-3 p-5 sm:p-10 ${className}`,
      style: { background: escuro ? corPrimaria : fundo === "cinza" ? "#F5F4F2" : "#fff" },
      children: [
        /* @__PURE__ */ jsx4(
          "h3",
          {
            className: "text-lg sm:text-2xl font-extrabold uppercase tracking-tight leading-snug break-words",
            style: { color: escuro ? "#fff" : corPrimaria },
            children: v.titulo
          }
        ),
        v.texto && /* @__PURE__ */ jsx4("p", { className: "text-base sm:text-lg font-medium leading-relaxed break-words", style: { color: escuro ? "rgba(255,255,255,0.95)" : GREATS_TEXTO }, children: v.texto }),
        v.cta_texto && /* @__PURE__ */ jsx4("div", { className: "pt-1", children: /* @__PURE__ */ jsx4(GreatsBotao, { texto: v.cta_texto, url: v.cta_url, variante: escuro ? "claro" : "escuro", cor: corPrimaria }) })
      ]
    }
  );
}
var GREATS_ICONES = [Gem, Footprints, RotateCcw];
var GREATS_TEXTO = "#374151";
var GREATS_ESCURECIMENTO_PADRAO = 25;
function GreatsRender({ conteudo }) {
  useGreatsFont();
  const c = conteudo || {};
  const corPrimaria = c.cor_primaria || "#1E3A5F";
  const corSecundaria = c.cor_secundaria || "#E5B3A0";
  const escurecimentoHero = Number.isFinite(Number(c.hero_escurecimento)) && c.hero_escurecimento !== "" && c.hero_escurecimento != null ? Number(c.hero_escurecimento) : GREATS_ESCURECIMENTO_PADRAO;
  const features = Array.isArray(c.features) && c.features.length > 0 ? c.features : GREATS_FEATURES_PADRAO;
  const depoimentos = Array.isArray(c.depoimentos) && c.depoimentos.length > 0 ? c.depoimentos : GREATS_DEPOIMENTOS_PADRAO;
  return /* @__PURE__ */ jsxs4("div", { lang: "pt-BR", style: { fontFamily: GREATS_FONT_STACK }, className: "bg-white", children: [
    /* @__PURE__ */ jsxs4("div", { "data-secao": "hero", className: "relative w-full min-h-[380px] sm:min-h-[440px] flex flex-col items-center justify-center text-center px-6 py-16 overflow-hidden", children: [
      c.hero_imagem ? /* @__PURE__ */ jsx4("img", { src: c.hero_imagem, alt: "", className: "absolute inset-0 w-full h-full object-cover" }) : /* @__PURE__ */ jsx4("div", { className: "absolute inset-0 bg-gray-300" }),
      /* @__PURE__ */ jsx4("div", { className: "absolute inset-0", style: { background: `rgba(0, 0, 0, ${escurecimentoHero / 100})` } }),
      /* @__PURE__ */ jsxs4("div", { className: "relative z-10 flex flex-col items-center gap-5", children: [
        /* @__PURE__ */ jsx4(
          "span",
          {
            className: "px-4 py-2 text-sm font-bold tracking-[0.12em] uppercase text-white",
            style: { background: corPrimaria },
            children: c.selo_texto
          }
        ),
        /* @__PURE__ */ jsx4("h1", { className: "text-3xl sm:text-5xl font-extrabold uppercase text-white leading-tight max-w-xl break-words", style: { textShadow: "0 2px 12px rgba(0,0,0,0.55)" }, children: c.hero_titulo }),
        /* @__PURE__ */ jsx4(GreatsBotao, { texto: c.hero_cta_texto, url: c.hero_cta_url, variante: "escuro", cor: corPrimaria })
      ] })
    ] }),
    /* @__PURE__ */ jsx4("div", { "data-secao": "selos", className: "grid grid-cols-1 sm:grid-cols-3 gap-6 px-6 sm:px-10 py-10", style: { background: "#F7F6F4" }, children: features.slice(0, 3).map((f, i) => {
      const Icone = GREATS_ICONES[i % GREATS_ICONES.length];
      return /* @__PURE__ */ jsxs4("div", { className: "flex flex-col gap-2", children: [
        f.icone_url ? (
          // Caixa fixa + object-contain: qualquer PNG fica do mesmo tamanho, sem distorcer.
          /* @__PURE__ */ jsx4("img", { src: f.icone_url, alt: "", className: "w-8 h-8 object-contain" })
        ) : /* @__PURE__ */ jsx4(Icone, { size: 30, style: { color: corPrimaria }, strokeWidth: 1.75 }),
        /* @__PURE__ */ jsx4("p", { className: "text-base sm:text-lg font-extrabold uppercase tracking-wide", style: { color: corPrimaria }, children: f.titulo || "Selo" }),
        /* @__PURE__ */ jsx4("p", { className: "text-base font-medium leading-relaxed", style: { color: GREATS_TEXTO }, children: f.descricao })
      ] }, i);
    }) }),
    /* @__PURE__ */ jsxs4("div", { "data-secao": "banner", className: "relative w-full", children: [
      /* @__PURE__ */ jsx4(GreatsImg, { src: c.banner_imagem, className: "w-full h-56 sm:h-72 object-cover" }),
      c.banner_anotacao && /* @__PURE__ */ jsx4("div", { className: "absolute left-3 bottom-3 sm:left-6 sm:bottom-6 bg-white px-4 py-2 flex items-center gap-1.5 shadow-md", children: /* @__PURE__ */ jsx4("span", { className: "text-gray-900 text-sm sm:text-base font-bold uppercase tracking-wide", children: c.banner_anotacao }) })
    ] }),
    /* @__PURE__ */ jsxs4("div", { "data-secao": "mosaico_1", className: "grid grid-cols-2", children: [
      /* @__PURE__ */ jsx4(GreatsBloco, { bloco: c.bloco_1, corPrimaria, fundo: "branco" }),
      /* @__PURE__ */ jsx4(GreatsImg, { src: c.mosaico_1_imagem, className: "w-full aspect-[4/5] object-cover" }),
      /* @__PURE__ */ jsx4(GreatsImg, { src: c.mosaico_2_imagem, className: "w-full aspect-[4/5] object-cover" }),
      /* @__PURE__ */ jsx4(GreatsBloco, { bloco: c.bloco_2, corPrimaria, fundo: "escuro" }),
      /* @__PURE__ */ jsx4("div", { className: "col-span-2 sm:col-span-1 sm:col-start-2", children: /* @__PURE__ */ jsx4(GreatsBloco, { bloco: c.bloco_3, corPrimaria, fundo: "cinza" }) })
    ] }),
    /* @__PURE__ */ jsxs4("div", { "data-secao": "faixa_cta", className: "grid grid-cols-1 sm:grid-cols-2 items-stretch", style: { background: "#F7F6F4" }, children: [
      /* @__PURE__ */ jsxs4("div", { className: "flex flex-col justify-center gap-3 p-6 sm:p-10", children: [
        /* @__PURE__ */ jsx4("h3", { className: "text-2xl sm:text-3xl font-extrabold uppercase tracking-tight leading-tight break-words", style: { color: corPrimaria }, children: c.cta2_bloco?.titulo }),
        c.cta2_bloco?.texto && /* @__PURE__ */ jsx4("p", { className: "text-base sm:text-lg font-medium leading-relaxed", style: { color: GREATS_TEXTO }, children: c.cta2_bloco.texto }),
        /* @__PURE__ */ jsx4("div", { className: "pt-1", children: /* @__PURE__ */ jsx4(GreatsBotao, { texto: c.cta2_bloco?.cta_texto, url: c.cta2_bloco?.cta_url, variante: "escuro", cor: corPrimaria }) })
      ] }),
      /* @__PURE__ */ jsx4(GreatsImg, { src: c.cta2_imagem, className: "w-full h-full min-h-[220px] object-cover" })
    ] }),
    /* @__PURE__ */ jsxs4("div", { "data-secao": "mosaico_2", className: "grid grid-cols-2", children: [
      /* @__PURE__ */ jsx4(GreatsBloco, { bloco: c.bloco_4, corPrimaria, fundo: "escuro" }),
      /* @__PURE__ */ jsx4(GreatsImg, { src: c.mosaico_3_imagem, className: "w-full aspect-square object-cover" }),
      /* @__PURE__ */ jsx4(GreatsImg, { src: c.mosaico_4_imagem, className: "w-full aspect-square object-cover" }),
      /* @__PURE__ */ jsx4(GreatsBloco, { bloco: c.bloco_5, corPrimaria, fundo: "branco" })
    ] }),
    /* @__PURE__ */ jsxs4("div", { "data-secao": "colecoes", className: "grid grid-cols-2", children: [
      /* @__PURE__ */ jsxs4("div", { className: "flex flex-col items-center justify-center gap-3 py-14 px-4", style: { background: corPrimaria }, children: [
        /* @__PURE__ */ jsx4("h3", { className: "text-white text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-center break-words", children: c.men_titulo }),
        /* @__PURE__ */ jsx4(GreatsBotao, { texto: c.men_cta_texto, url: c.men_cta_url, variante: "claro", cor: corPrimaria })
      ] }),
      /* @__PURE__ */ jsxs4("div", { className: "flex flex-col items-center justify-center gap-3 py-14 px-4", style: { background: corSecundaria }, children: [
        /* @__PURE__ */ jsx4("h3", { className: "text-white text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-center break-words", children: c.women_titulo }),
        /* @__PURE__ */ jsx4(GreatsBotao, { texto: c.women_cta_texto, url: c.women_cta_url, variante: "claro", cor: corSecundaria })
      ] })
    ] }),
    /* @__PURE__ */ jsx4("div", { "data-secao": "depoimentos", className: "grid grid-cols-1 sm:grid-cols-2 gap-8 px-6 sm:px-10 py-12 text-center", children: depoimentos.slice(0, 2).map((d, i) => /* @__PURE__ */ jsxs4("div", { className: "flex flex-col items-center gap-2", children: [
      /* @__PURE__ */ jsx4(Quote, { size: 20, className: "text-gray-400", fill: "currentColor" }),
      /* @__PURE__ */ jsx4("div", { className: "flex gap-0.5", children: Array.from({ length: 5 }).map((_, j) => /* @__PURE__ */ jsx4(Star2, { size: 18, className: "text-amber-500", fill: "currentColor" }, j)) }),
      /* @__PURE__ */ jsx4("p", { className: "text-base sm:text-lg font-medium leading-relaxed", style: { color: GREATS_TEXTO }, children: d.texto }),
      /* @__PURE__ */ jsx4("p", { className: "text-base font-bold", style: { color: corPrimaria }, children: d.nome })
    ] }, i)) }),
    /* @__PURE__ */ jsx4("div", { "data-secao": "rodape", className: "text-center text-sm text-gray-600 px-6 py-6 border-t border-gray-200", children: c.rodape_texto })
  ] });
}

// js/landing-pages/src/LandingPagesLista.jsx
import { useEffect as useEffect7, useState as useState6 } from "react";
import { useNavigate } from "react-router-dom";
import { Rocket, Plus as Plus2, X as X2, Copy, CopyPlus, Trash2 as Trash22, Eye as Eye2, Users, ExternalLink, Play, Pause, Check, Settings, MessageCircle as MessageCircle2, Building2 } from "lucide-react";

// js/landing-pages/src/dominio.js
import { useEffect as useEffect5, useState as useState4 } from "react";
var dominios = null;
var carregando = null;
var ouvintes = /* @__PURE__ */ new Set();
function definirDominioProprio(endereco, empresaId = 1) {
  dominios = { ...dominios || {}, [empresaId]: endereco || "" };
  ouvintes.forEach((f) => f(dominios));
}
function carregar2() {
  if (!carregando) {
    carregando = listarEmpresas().then((lista2) => {
      dominios = Object.fromEntries(lista2.map((e) => [e.id, e.dominio || ""]));
      ouvintes.forEach((f) => f(dominios));
    }).catch(() => {
      carregando = null;
    });
  }
}
function urlPublica(slug, endereco) {
  return endereco ? `https://${endereco}/${slug}` : `${window.location.origin}${getConfig().rotaPublica}/${slug}`;
}
function useUrlPublica() {
  const [mapa, setMapa] = useState4(dominios);
  useEffect5(() => {
    ouvintes.add(setMapa);
    if (dominios === null) carregar2();
    else setMapa(dominios);
    return () => {
      ouvintes.delete(setMapa);
    };
  }, []);
  return (slug, empresaId = 1) => urlPublica(slug, mapa?.[empresaId] || "");
}
var semProtocolo = (url) => url.replace(/^https?:\/\//, "");

// js/landing-pages/src/ModalConfiguracoes.jsx
import { useEffect as useEffect6, useRef as useRef3, useState as useState5 } from "react";
import { X, Upload, Trash2, Globe, Activity } from "lucide-react";
import { Fragment as Fragment2, jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
var RASTREAMENTO_VAZIO = { ga4_id: "", ads_id: "", ads_rotulo_lead: "", ads_rotulo_whatsapp: "", hotjar_id: "", clarity_id: "" };
var CAMPOS_RASTREAMENTO = [
  ["ga4_id", "Google Analytics 4 (ID de medi\xE7\xE3o)", "G-AB12CD34EF", "Analytics \u2192 Administrador \u2192 Fluxos de dados \u2192 o fluxo do site."],
  ["ads_id", "Google Ads (ID da tag)", "AW-123456789", "Google Ads \u2192 Metas \u2192 Convers\xF5es \u2192 a a\xE7\xE3o \u2192 Configurar tag."],
  ["ads_rotulo_lead", 'Convers\xE3o "lead enviado" (r\xF3tulo)', "AbCdEf123", "O texto depois da barra em send_to: AW-123456789/AbCdEf123. Pode colar o send_to inteiro."],
  ["ads_rotulo_whatsapp", 'Convers\xE3o "clique no WhatsApp" (r\xF3tulo)', "XyZ789", "Uma segunda a\xE7\xE3o de convers\xE3o no Google Ads, s\xF3 para o clique no WhatsApp."],
  ["hotjar_id", "Hotjar (Site ID)", "3456789", "Hotjar \u2192 Sites & Organizations. Grava sess\xF5es e mapas de calor."],
  ["clarity_id", "Microsoft Clarity (Project ID)", "abcd1234ef", "Clarity \u2192 Settings \u2192 Overview. Gratuito; grava sess\xF5es e mapas de calor."]
];
var inputCls = "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400";
function Interruptor({ ligado, onChange, label }) {
  return /* @__PURE__ */ jsx5(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": ligado,
      "aria-label": label,
      onClick: () => onChange(!ligado),
      className: `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${ligado ? "bg-emerald-500" : "bg-gray-300"}`,
      children: /* @__PURE__ */ jsx5("span", { className: `inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${ligado ? "translate-x-5" : "translate-x-0.5"}` })
    }
  );
}
function ModalConfiguracoes({ onClose, empresaId = 1 }) {
  const [cfg, setCfg] = useState5(null);
  const [erroCarregar, setErroCarregar] = useState5("");
  const [salvando, setSalvando] = useState5(false);
  const [enviandoLogo, setEnviandoLogo] = useState5(false);
  const [enviandoFavicon, setEnviandoFavicon] = useState5(false);
  const [erro, setErro] = useState5("");
  const [salvo, setSalvo] = useState5(false);
  const inputLogo = useRef3(null);
  const inputFavicon = useRef3(null);
  const [testeGoogle, setTesteGoogle] = useState5(null);
  const [paginas, setPaginas] = useState5([]);
  const [testeDominio, setTesteDominio] = useState5(null);
  useEffect6(() => {
    obterConfiguracoes(empresaId).then(setCfg).catch((e) => setErroCarregar(e.message));
    listarLandingPages().then((l) => setPaginas(l.filter((p) => (p.empresa_id || 1) === empresaId))).catch(() => {
    });
  }, [empresaId]);
  function setDominio(campo, valor) {
    setCfg((c) => ({ ...c, dominio: { endereco: "", pagina_inicial: "", ...c.dominio, [campo]: valor } }));
    setSalvo(false);
    if (campo === "endereco") setTesteDominio(null);
  }
  async function handleTestarDominio() {
    const endereco = (cfg.dominio?.endereco || "").trim().replace(/^https?:\/\//, "").split("/")[0];
    setTesteDominio({ carregando: true });
    try {
      await fetch(`https://${endereco}/`, { mode: "no-cors", cache: "no-store" });
      setTesteDominio({ ok: true });
    } catch {
      setTesteDominio({ erro: true });
    }
  }
  function setWhatsapp(campo, valor) {
    setCfg((c) => ({ ...c, whatsapp: { ...c.whatsapp, [campo]: valor } }));
    setSalvo(false);
  }
  function setMenu(campo, valor) {
    setCfg((c) => ({ ...c, menu: { ...c.menu, [campo]: valor } }));
    setSalvo(false);
  }
  function setRastreamento(campo, valor) {
    setCfg((c) => ({ ...c, rastreamento: { ...RASTREAMENTO_VAZIO, ...c.rastreamento, [campo]: valor } }));
    setSalvo(false);
  }
  function setGoogle(campo, valor) {
    setCfg((c) => ({ ...c, google: { busca: "", nota_minima: 4, ...c.google, [campo]: valor } }));
    setSalvo(false);
    if (campo === "busca") setTesteGoogle(null);
  }
  async function handleTestarGoogle() {
    setTesteGoogle({ carregando: true });
    try {
      setTesteGoogle({ ok: await testarAvaliacoesGoogle(cfg.google?.busca || "") });
    } catch (e) {
      setTesteGoogle({ erro: e.message });
    }
  }
  function setNomeEmpresa(valor) {
    setCfg((c) => ({ ...c, empresa: { ...c.empresa, nome: valor } }));
    setSalvo(false);
  }
  function setMarca(campo, url) {
    setCfg((c) => ({ ...c, marca: { ...c.marca, [campo]: url } }));
    setSalvo(false);
  }
  const setLogo = (url) => setMarca("logo_url", url);
  async function handleFavicon(file) {
    if (!file) return;
    setEnviandoFavicon(true);
    setErro("");
    try {
      const { url } = await uploadImagemLandingPage(file);
      setMarca("favicon_url", url);
    } catch (e) {
      setErro(e.message);
    } finally {
      setEnviandoFavicon(false);
      if (inputFavicon.current) inputFavicon.current.value = "";
    }
  }
  async function handleLogo(file) {
    if (!file) return;
    setEnviandoLogo(true);
    setErro("");
    try {
      const { url } = await uploadImagemLandingPage(file);
      setLogo(url);
    } catch (e) {
      setErro(e.message);
    } finally {
      setEnviandoLogo(false);
      if (inputLogo.current) inputLogo.current.value = "";
    }
  }
  async function handleSalvar() {
    setSalvando(true);
    setErro("");
    try {
      const atualizado = await salvarConfiguracoes({
        whatsapp: cfg.whatsapp,
        marca: cfg.marca,
        menu: cfg.menu,
        ...cfg.google ? { google: cfg.google } : {},
        ...cfg.dominio ? { dominio: cfg.dominio } : {},
        ...cfg.rastreamento ? { rastreamento: cfg.rastreamento } : {},
        ...cfg.empresa ? { empresa: cfg.empresa } : {}
      }, empresaId);
      setCfg(atualizado);
      definirDominioProprio(atualizado.dominio?.endereco, empresaId);
      setSalvo(true);
    } catch (e) {
      setErro(e.message);
    } finally {
      setSalvando(false);
    }
  }
  return /* @__PURE__ */ jsxs5("div", { className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4", children: [
    /* @__PURE__ */ jsx5("div", { className: "absolute inset-0 bg-black/50 backdrop-blur-sm", onClick: onClose }),
    /* @__PURE__ */ jsxs5("div", { className: "relative bg-white w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]", children: [
      /* @__PURE__ */ jsxs5("div", { className: "flex items-center justify-between px-5 py-4 border-b border-gray-100", children: [
        /* @__PURE__ */ jsxs5("div", { children: [
          /* @__PURE__ */ jsx5("h2", { className: "text-base font-bold text-gray-900", children: "Configura\xE7\xF5es" }),
          /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400", children: empresaId === 1 && !cfg?.empresa?.nome ? "Valem para todas as landing pages" : `Valem para as p\xE1ginas de ${cfg?.empresa?.nome || "esta empresa"}` })
        ] }),
        /* @__PURE__ */ jsx5("button", { onClick: onClose, className: "p-1.5 rounded-lg hover:bg-gray-100 text-gray-400", "aria-label": "Fechar", children: /* @__PURE__ */ jsx5(X, { size: 18 }) })
      ] }),
      /* @__PURE__ */ jsxs5("div", { className: "p-5 overflow-y-auto space-y-6", children: [
        !cfg && !erroCarregar && /* @__PURE__ */ jsx5("p", { className: "text-sm text-gray-400 text-center py-6", children: "Carregando..." }),
        erroCarregar && /* @__PURE__ */ jsx5("p", { className: "text-sm text-red-600 text-center py-6", children: erroCarregar }),
        cfg && /* @__PURE__ */ jsxs5(Fragment2, { children: [
          /* @__PURE__ */ jsxs5("section", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxs5("div", { className: "flex items-center justify-between gap-3", children: [
              /* @__PURE__ */ jsxs5("div", { className: "flex items-center gap-2.5", children: [
                /* @__PURE__ */ jsx5("span", { className: "flex items-center justify-center w-8 h-8 rounded-full text-white", style: { background: "#25D366" }, children: /* @__PURE__ */ jsx5(IconeWhatsApp, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ jsxs5("div", { children: [
                  /* @__PURE__ */ jsx5("p", { className: "text-sm font-semibold text-gray-900", children: "Bot\xE3o de WhatsApp" }),
                  /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-500", children: "Bot\xE3o verde flutuante no canto inferior direito de todas as p\xE1ginas." })
                ] })
              ] }),
              /* @__PURE__ */ jsx5(Interruptor, { ligado: cfg.whatsapp.ativo, onChange: (v) => setWhatsapp("ativo", v), label: "Ativar bot\xE3o de WhatsApp" })
            ] }),
            /* @__PURE__ */ jsxs5("div", { className: "space-y-3 pl-0 sm:pl-10", children: [
              /* @__PURE__ */ jsxs5("div", { children: [
                /* @__PURE__ */ jsx5("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "N\xFAmero do WhatsApp (com DDD)" }),
                /* @__PURE__ */ jsx5(
                  "input",
                  {
                    value: cfg.whatsapp.numero,
                    onChange: (e) => setWhatsapp("numero", e.target.value),
                    placeholder: "(11) 99999-9999",
                    inputMode: "tel",
                    className: inputCls
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs5("div", { children: [
                /* @__PURE__ */ jsx5("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Mensagem padr\xE3o" }),
                /* @__PURE__ */ jsx5(
                  "textarea",
                  {
                    value: cfg.whatsapp.mensagem,
                    onChange: (e) => setWhatsapp("mensagem", e.target.value),
                    rows: 3,
                    placeholder: "Ol\xE1! Vim pela p\xE1gina e gostaria de mais informa\xE7\xF5es.",
                    className: `${inputCls} resize-none`
                  }
                ),
                /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400 mt-1", children: "J\xE1 vem escrita quando o visitante abre a conversa." })
              ] }),
              cfg.whatsapp.ativo && /* @__PURE__ */ jsxs5("div", { className: "flex items-center justify-between gap-3", children: [
                /* @__PURE__ */ jsxs5("div", { children: [
                  /* @__PURE__ */ jsx5("p", { className: "text-xs font-medium text-gray-700", children: "Bolinha de notifica\xE7\xE3o" }),
                  /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400", children: "C\xEDrculo vermelho pulsando no bot\xE3o, como uma mensagem nova." })
                ] }),
                /* @__PURE__ */ jsx5(Interruptor, { ligado: cfg.whatsapp.notificacao !== false, onChange: (v) => setWhatsapp("notificacao", v), label: "Mostrar bolinha de notifica\xE7\xE3o" })
              ] }),
              cfg.whatsapp.ativo && /* @__PURE__ */ jsxs5("div", { className: "flex items-center justify-between gap-3", children: [
                /* @__PURE__ */ jsxs5("div", { children: [
                  /* @__PURE__ */ jsx5("p", { className: "text-xs font-medium text-gray-700", children: "Usar a mensagem de cada p\xE1gina" }),
                  /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400", children: "Se a p\xE1gina tem mensagem de WhatsApp pr\xF3pria, o bot\xE3o flutuante usa ela, e d\xE1 para saber de qual p\xE1gina veio o contato. Sem mensagem pr\xF3pria, vai a padr\xE3o acima." })
                ] }),
                /* @__PURE__ */ jsx5(Interruptor, { ligado: Boolean(cfg.whatsapp.mensagem_da_pagina), onChange: (v) => setWhatsapp("mensagem_da_pagina", v), label: "Usar a mensagem de cada p\xE1gina" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs5("section", { className: "space-y-3 pt-5 border-t border-gray-100", children: [
            /* @__PURE__ */ jsxs5("div", { children: [
              /* @__PURE__ */ jsx5("p", { className: "text-sm font-semibold text-gray-900", children: "Identidade de marca" }),
              /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-500", children: "O logo aparece no topo de todas as p\xE1ginas, e o favicon na aba do navegador." })
            ] }),
            /* @__PURE__ */ jsxs5("div", { children: [
              /* @__PURE__ */ jsx5("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Nome da empresa" }),
              /* @__PURE__ */ jsx5("input", { value: cfg.empresa?.nome || "", onChange: (e) => setNomeEmpresa(e.target.value), placeholder: empresaId === 1 ? "Principal" : "", className: inputCls })
            ] }),
            /* @__PURE__ */ jsxs5("div", { children: [
              /* @__PURE__ */ jsx5("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Fonte das p\xE1ginas" }),
              /* @__PURE__ */ jsxs5("select", { value: cfg.marca.fonte || "", onChange: (e) => setMarca("fonte", e.target.value), className: inputCls + " bg-white", children: [
                /* @__PURE__ */ jsx5("option", { value: "", children: "Padr\xE3o do modelo" }),
                FONTES_MARCA.map((f) => /* @__PURE__ */ jsx5("option", { value: f, children: f }, f))
              ] }),
              /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400 mt-1", children: "Vale para o modelo Leader; os outros modelos mant\xEAm a pr\xF3pria fonte." })
            ] }),
            /* @__PURE__ */ jsxs5("div", { children: [
              /* @__PURE__ */ jsx5("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "T\xEDtulo da aba do navegador" }),
              /* @__PURE__ */ jsx5("input", { value: cfg.marca.titulo || "", onChange: (e) => setMarca("titulo", e.target.value), placeholder: "Ex: Otovida | Oftalmologia", className: inputCls }),
              /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400 mt-1", children: 'Usado nas p\xE1ginas que n\xE3o t\xEAm t\xEDtulo pr\xF3prio (campo "T\xEDtulo da p\xE1gina" no editor).' })
            ] }),
            cfg.marca.logo_url ? /* @__PURE__ */ jsxs5("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx5("div", { className: "flex items-center justify-center rounded-lg border border-gray-200 bg-white px-4 py-3", children: /* @__PURE__ */ jsx5("img", { src: cfg.marca.logo_url, alt: "Logo", className: "h-12 w-auto max-w-[200px] object-contain" }) }),
              /* @__PURE__ */ jsxs5("div", { className: "flex flex-col gap-1.5", children: [
                /* @__PURE__ */ jsxs5("button", { type: "button", onClick: () => inputLogo.current?.click(), disabled: enviandoLogo, className: "flex items-center gap-1.5 text-xs font-medium text-violet-600 hover:text-violet-700", children: [
                  /* @__PURE__ */ jsx5(Upload, { size: 13 }),
                  " ",
                  enviandoLogo ? "Enviando..." : "Trocar logo"
                ] }),
                /* @__PURE__ */ jsxs5("button", { type: "button", onClick: () => setLogo(null), className: "flex items-center gap-1.5 text-xs font-medium text-red-500 hover:text-red-600", children: [
                  /* @__PURE__ */ jsx5(Trash2, { size: 13 }),
                  " Remover"
                ] })
              ] })
            ] }) : /* @__PURE__ */ jsxs5(
              "button",
              {
                type: "button",
                onClick: () => inputLogo.current?.click(),
                disabled: enviandoLogo,
                className: "flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-gray-300 text-sm text-gray-500 hover:border-violet-400 hover:text-violet-600",
                children: [
                  /* @__PURE__ */ jsx5(Upload, { size: 14 }),
                  enviandoLogo ? "Enviando..." : "Enviar logo"
                ]
              }
            ),
            /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400", children: "Dica: PNG com fundo transparente fica melhor." }),
            /* @__PURE__ */ jsx5("input", { ref: inputLogo, type: "file", accept: "image/*", className: "hidden", onChange: (e) => handleLogo(e.target.files?.[0]) }),
            /* @__PURE__ */ jsxs5("div", { className: "pt-2", children: [
              /* @__PURE__ */ jsx5("p", { className: "text-xs font-medium text-gray-700", children: "Favicon" }),
              /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400 mb-2", children: "O \xEDcone pequeno que aparece na aba do navegador, em todas as p\xE1ginas." }),
              /* @__PURE__ */ jsxs5("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxs5("div", { className: "flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 min-w-0", children: [
                  cfg.marca.favicon_url ? /* @__PURE__ */ jsx5("img", { src: cfg.marca.favicon_url, alt: "Favicon", className: "w-4 h-4 object-contain shrink-0" }) : /* @__PURE__ */ jsx5("span", { className: "w-4 h-4 rounded-sm bg-gray-300 shrink-0" }),
                  /* @__PURE__ */ jsx5("span", { className: "text-xs text-gray-500 truncate", children: cfg.marca.favicon_url ? "Seu favicon" : "Favicon padr\xE3o do site" })
                ] }),
                /* @__PURE__ */ jsxs5("div", { className: "flex flex-col gap-1.5", children: [
                  /* @__PURE__ */ jsxs5("button", { type: "button", onClick: () => inputFavicon.current?.click(), disabled: enviandoFavicon, className: "flex items-center gap-1.5 text-xs font-medium text-violet-600 hover:text-violet-700", children: [
                    /* @__PURE__ */ jsx5(Upload, { size: 13 }),
                    " ",
                    enviandoFavicon ? "Enviando..." : cfg.marca.favicon_url ? "Trocar favicon" : "Enviar favicon"
                  ] }),
                  cfg.marca.favicon_url && /* @__PURE__ */ jsxs5("button", { type: "button", onClick: () => setMarca("favicon_url", null), className: "flex items-center gap-1.5 text-xs font-medium text-red-500 hover:text-red-600", children: [
                    /* @__PURE__ */ jsx5(Trash2, { size: 13 }),
                    " Remover"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400 mt-1", children: "Use um PNG quadrado (ex: 512\xD7512), com fundo transparente." }),
              /* @__PURE__ */ jsx5("input", { ref: inputFavicon, type: "file", accept: "image/png,image/webp", className: "hidden", onChange: (e) => handleFavicon(e.target.files?.[0]) })
            ] })
          ] }),
          /* @__PURE__ */ jsxs5("section", { className: "space-y-3 pt-5 border-t border-gray-100", children: [
            /* @__PURE__ */ jsxs5("div", { className: "flex items-center justify-between gap-3", children: [
              /* @__PURE__ */ jsxs5("div", { children: [
                /* @__PURE__ */ jsx5("p", { className: "text-sm font-semibold text-gray-900", children: "Menu no topo" }),
                /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-500", children: "No computador: logo \xE0 esquerda e um bot\xE3o \xE0 direita. No celular: s\xF3 o logo, centralizado." })
              ] }),
              /* @__PURE__ */ jsx5(Interruptor, { ligado: cfg.menu.ativo, onChange: (v) => setMenu("ativo", v), label: "Ativar menu no topo" })
            ] }),
            cfg.menu.ativo && /* @__PURE__ */ jsxs5("div", { className: "space-y-3", children: [
              !cfg.marca.logo_url && /* @__PURE__ */ jsx5("p", { className: "text-xs text-amber-700", children: 'Envie o logo em "Identidade de marca" para ele aparecer no menu.' }),
              /* @__PURE__ */ jsxs5("div", { className: "flex items-center justify-between gap-3", children: [
                /* @__PURE__ */ jsxs5("div", { children: [
                  /* @__PURE__ */ jsx5("p", { className: "text-xs font-medium text-gray-700", children: "Menu fixo no topo" }),
                  /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400", children: "O menu continua vis\xEDvel no topo da tela enquanto o visitante rola a p\xE1gina." })
                ] }),
                /* @__PURE__ */ jsx5(Interruptor, { ligado: cfg.menu.fixo === true, onChange: (v) => setMenu("fixo", v), label: "Manter o menu fixo no topo" })
              ] }),
              /* @__PURE__ */ jsxs5("div", { className: "flex items-center justify-between gap-3", children: [
                /* @__PURE__ */ jsxs5("div", { children: [
                  /* @__PURE__ */ jsx5("p", { className: "text-xs font-medium text-gray-700", children: "Anima\xE7\xE3o no bot\xE3o" }),
                  /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400", children: "O bot\xE3o balan\xE7a de leve a cada poucos segundos, para chamar a aten\xE7\xE3o do visitante." })
                ] }),
                /* @__PURE__ */ jsx5(Interruptor, { ligado: cfg.menu.cta_tilt === true, onChange: (v) => setMenu("cta_tilt", v), label: "Animar o bot\xE3o do menu" })
              ] }),
              /* @__PURE__ */ jsxs5("div", { children: [
                /* @__PURE__ */ jsx5("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Texto do bot\xE3o" }),
                /* @__PURE__ */ jsx5(
                  "input",
                  {
                    value: cfg.menu.cta_texto,
                    onChange: (e) => setMenu("cta_texto", e.target.value),
                    placeholder: "Ex: Fale conosco",
                    className: inputCls
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs5("div", { children: [
                /* @__PURE__ */ jsx5("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "O bot\xE3o leva para" }),
                /* @__PURE__ */ jsx5("div", { className: "flex gap-2", children: [["whatsapp", "WhatsApp"], ["contato", "Se\xE7\xE3o de contato"], ["url", "Um link"]].map(([valor, rotulo]) => /* @__PURE__ */ jsx5(
                  "button",
                  {
                    type: "button",
                    onClick: () => setMenu("cta_destino", valor),
                    className: `flex-1 rounded-lg border-2 px-3 py-2 text-sm font-medium transition-colors ${cfg.menu.cta_destino === valor ? "border-violet-500 bg-violet-50 text-violet-700" : "border-gray-200 text-gray-600 hover:border-gray-300"}`,
                    children: rotulo
                  },
                  valor
                )) }),
                cfg.menu.cta_destino === "whatsapp" && /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400 mt-1", children: 'Usa o n\xFAmero e a mensagem da se\xE7\xE3o "Bot\xE3o de WhatsApp" (funciona mesmo com o bot\xE3o flutuante desligado).' }),
                cfg.menu.cta_destino === "contato" && /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400 mt-1", children: 'Rola a p\xE1gina, com transi\xE7\xE3o suave, at\xE9 a se\xE7\xE3o de contato. Cada p\xE1gina escolhe a sua no editor (campo "Se\xE7\xE3o de contato"); sem escolha, vai para o formul\xE1rio do modelo.' })
              ] }),
              /* @__PURE__ */ jsxs5("div", { children: [
                /* @__PURE__ */ jsx5("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Cor do bot\xE3o" }),
                /* @__PURE__ */ jsx5("div", { className: "grid grid-cols-3 gap-2", children: [["padrao", "Padr\xE3o"], ["principal", "Cor principal da p\xE1gina"], ["destaque", "Cor de destaque da p\xE1gina"]].map(([valor, rotulo]) => /* @__PURE__ */ jsx5(
                  "button",
                  {
                    type: "button",
                    onClick: () => setMenu("cta_cor", valor),
                    className: `rounded-lg border-2 px-2 py-2 text-xs font-medium leading-tight transition-colors ${(cfg.menu.cta_cor || "padrao") === valor ? "border-violet-500 bg-violet-50 text-violet-700" : "border-gray-200 text-gray-600 hover:border-gray-300"}`,
                    children: rotulo
                  },
                  valor
                )) }),
                /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400 mt-1", children: "Padr\xE3o: verde quando leva ao WhatsApp, escuro nos outros casos. As cores da p\xE1gina acompanham as cores escolhidas em cada landing page (modelos sem cor pr\xF3pria usam o escuro)." })
              ] }),
              cfg.menu.cta_destino === "url" && /* @__PURE__ */ jsxs5("div", { children: [
                /* @__PURE__ */ jsx5("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Link" }),
                /* @__PURE__ */ jsx5(
                  "input",
                  {
                    value: cfg.menu.cta_url,
                    onChange: (e) => setMenu("cta_url", e.target.value),
                    placeholder: "https://...",
                    className: inputCls
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs5("section", { className: "space-y-3 pt-5 border-t border-gray-100", children: [
            /* @__PURE__ */ jsxs5("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsx5("span", { className: "flex items-center justify-center w-8 h-8 rounded-full bg-white border border-gray-200", children: /* @__PURE__ */ jsx5(LogoGoogle, { size: 18 }) }),
              /* @__PURE__ */ jsxs5("div", { children: [
                /* @__PURE__ */ jsx5("p", { className: "text-sm font-semibold text-gray-900", children: "Avalia\xE7\xF5es do Google" }),
                /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-500", children: 'Mostra as avalia\xE7\xF5es do seu Perfil da Empresa no Google na prova social das p\xE1ginas. Cada p\xE1gina liga no editor (Leader: "Prova social: avalia\xE7\xF5es do Google").' })
              ] })
            ] }),
            /* @__PURE__ */ jsxs5("div", { children: [
              /* @__PURE__ */ jsx5("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Loja no Google" }),
              /* @__PURE__ */ jsxs5("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsx5(
                  "input",
                  {
                    value: cfg.google?.busca || "",
                    onChange: (e) => setGoogle("busca", e.target.value),
                    placeholder: "Ex: \xD3tica Exemplo, S\xE3o Paulo SP (ou o Place ID)",
                    className: inputCls
                  }
                ),
                /* @__PURE__ */ jsx5(
                  "button",
                  {
                    type: "button",
                    onClick: handleTestarGoogle,
                    disabled: !(cfg.google?.busca || "").trim() || testeGoogle?.carregando,
                    className: "shrink-0 px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50",
                    children: testeGoogle?.carregando ? "Buscando..." : "Testar"
                  }
                )
              ] }),
              /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400 mt-1", children: "Nome da loja e cidade, como voc\xEA buscaria no Google Maps. Em branco, desliga." }),
              testeGoogle?.ok && /* @__PURE__ */ jsxs5("p", { className: "text-xs text-emerald-700 mt-1", children: [
                "Encontrado: ",
                /* @__PURE__ */ jsx5("strong", { children: testeGoogle.ok.nome }),
                ", nota ",
                formatarNota(testeGoogle.ok.nota),
                " (",
                testeGoogle.ok.total,
                " avalia\xE7\xF5es). O Google libera at\xE9 5 avalia\xE7\xF5es; ",
                testeGoogle.ok.avaliacoes.filter((a) => a.texto && a.nota >= (cfg.google?.nota_minima || 1)).length,
                " passam na nota m\xEDnima."
              ] }),
              testeGoogle?.erro && /* @__PURE__ */ jsx5("p", { className: "text-xs text-red-600 mt-1", children: testeGoogle.erro })
            ] }),
            /* @__PURE__ */ jsxs5("div", { children: [
              /* @__PURE__ */ jsx5("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Mostrar s\xF3 avalia\xE7\xF5es a partir de" }),
              /* @__PURE__ */ jsx5("div", { className: "flex gap-2", children: [3, 4, 5].map((n) => /* @__PURE__ */ jsxs5(
                "button",
                {
                  type: "button",
                  onClick: () => setGoogle("nota_minima", n),
                  className: `flex-1 rounded-lg border-2 px-3 py-2 text-sm font-medium transition-colors ${(cfg.google?.nota_minima ?? 4) === n ? "border-violet-500 bg-violet-50 text-violet-700" : "border-gray-200 text-gray-600 hover:border-gray-300"}`,
                  children: [
                    n,
                    " ",
                    n === 1 ? "estrela" : "estrelas"
                  ]
                },
                n
              )) }),
              /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400 mt-1", children: "As avalia\xE7\xF5es s\xE3o atualizadas sozinhas algumas vezes por dia." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs5("section", { className: "space-y-3 pt-5 border-t border-gray-100", children: [
            /* @__PURE__ */ jsxs5("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsx5("span", { className: "flex items-center justify-center w-8 h-8 rounded-full bg-sky-100 text-sky-700", children: /* @__PURE__ */ jsx5(Globe, { size: 16 }) }),
              /* @__PURE__ */ jsxs5("div", { children: [
                /* @__PURE__ */ jsx5("p", { className: "text-sm font-semibold text-gray-900", children: "Dom\xEDnio pr\xF3prio" }),
                /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-500", children: "Publica as p\xE1ginas num subdom\xEDnio do seu site (ex: lp.suaotica.com.br/promocao) em vez do endere\xE7o do sistema." })
              ] })
            ] }),
            /* @__PURE__ */ jsxs5("div", { children: [
              /* @__PURE__ */ jsx5("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Endere\xE7o" }),
              /* @__PURE__ */ jsxs5("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsx5(
                  "input",
                  {
                    value: cfg.dominio?.endereco || "",
                    onChange: (e) => setDominio("endereco", e.target.value),
                    placeholder: "lp.suaotica.com.br",
                    className: inputCls
                  }
                ),
                /* @__PURE__ */ jsx5(
                  "button",
                  {
                    type: "button",
                    onClick: handleTestarDominio,
                    disabled: !(cfg.dominio?.endereco || "").trim() || testeDominio?.carregando,
                    className: "shrink-0 px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50",
                    children: testeDominio?.carregando ? "Testando..." : "Testar"
                  }
                )
              ] }),
              /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400 mt-1", children: "S\xF3 o endere\xE7o, sem https://. Em branco, os links continuam no endere\xE7o do sistema." }),
              testeDominio?.ok && /* @__PURE__ */ jsx5("p", { className: "text-xs text-emerald-700 mt-1", children: "O dom\xEDnio est\xE1 respondendo." }),
              testeDominio?.erro && /* @__PURE__ */ jsx5("p", { className: "text-xs text-amber-700 mt-1", children: "O dom\xEDnio ainda n\xE3o responde. Depois de configurar o DNS, pode levar de alguns minutos a algumas horas." })
            ] }),
            /* @__PURE__ */ jsxs5("div", { children: [
              /* @__PURE__ */ jsx5("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "P\xE1gina na raiz do dom\xEDnio" }),
              /* @__PURE__ */ jsxs5(
                "select",
                {
                  value: cfg.dominio?.pagina_inicial || "",
                  onChange: (e) => setDominio("pagina_inicial", e.target.value),
                  className: inputCls,
                  children: [
                    /* @__PURE__ */ jsx5("option", { value: "", children: "Nenhuma" }),
                    paginas.map((p) => /* @__PURE__ */ jsxs5("option", { value: p.slug, children: [
                      p.nome,
                      p.status !== "publicada" ? " (n\xE3o publicada)" : ""
                    ] }, p.id))
                  ]
                }
              ),
              /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400 mt-1", children: "O que abre quando algu\xE9m acessa s\xF3 o dom\xEDnio, sem o nome da p\xE1gina." })
            ] }),
            getConfig().instrucoesDominio && /* @__PURE__ */ jsxs5("div", { className: "rounded-lg bg-gray-50 border border-gray-100 p-3", children: [
              /* @__PURE__ */ jsx5("p", { className: "text-xs font-semibold text-gray-700 mb-1", children: "Como ligar o dom\xEDnio" }),
              /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-600 whitespace-pre-line", children: getConfig().instrucoesDominio })
            ] })
          ] }),
          /* @__PURE__ */ jsxs5("section", { className: "space-y-3 pt-5 border-t border-gray-100", children: [
            /* @__PURE__ */ jsxs5("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsx5("span", { className: "shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-amber-100 text-amber-700", children: /* @__PURE__ */ jsx5(Activity, { size: 16 }) }),
              /* @__PURE__ */ jsxs5("div", { children: [
                /* @__PURE__ */ jsx5("p", { className: "text-sm font-semibold text-gray-900", children: "Rastreamento" }),
                /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-500", children: "Mede visitas, cliques no WhatsApp e leads no Google Analytics e no Google Ads, e grava as sess\xF5es (Hotjar ou Clarity). Preencha s\xF3 o ID de cada ferramenta; em branco, n\xE3o carrega." })
              ] })
            ] }),
            CAMPOS_RASTREAMENTO.map(([chave, rotulo, exemplo, ajuda]) => /* @__PURE__ */ jsxs5("div", { children: [
              /* @__PURE__ */ jsx5("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: rotulo }),
              /* @__PURE__ */ jsx5(
                "input",
                {
                  value: cfg.rastreamento?.[chave] || "",
                  onChange: (e) => setRastreamento(chave, e.target.value),
                  placeholder: exemplo,
                  className: inputCls,
                  spellCheck: false
                }
              ),
              /* @__PURE__ */ jsx5("p", { className: "text-xs text-gray-400 mt-1", children: ajuda })
            ] }, chave)),
            /* @__PURE__ */ jsxs5("p", { className: "text-xs text-gray-400", children: [
              "Os eventos enviados s\xE3o ",
              /* @__PURE__ */ jsx5("span", { className: "font-mono", children: "whatsapp_clique" }),
              " e ",
              /* @__PURE__ */ jsx5("span", { className: "font-mono", children: "generate_lead" }),
              ". A pr\xE9-visualiza\xE7\xE3o do editor n\xE3o conta."
            ] })
          ] })
        ] }),
        erro && /* @__PURE__ */ jsx5("p", { className: "text-xs text-red-600", children: erro })
      ] }),
      /* @__PURE__ */ jsxs5("div", { className: "px-5 py-4 border-t border-gray-100 flex items-center justify-end gap-2", children: [
        salvo && /* @__PURE__ */ jsx5("span", { className: "text-xs text-emerald-600 mr-auto", children: "Configura\xE7\xF5es salvas" }),
        /* @__PURE__ */ jsx5("button", { type: "button", onClick: onClose, className: "px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100", children: "Fechar" }),
        /* @__PURE__ */ jsx5(
          "button",
          {
            type: "button",
            onClick: handleSalvar,
            disabled: !cfg || salvando || enviandoLogo || enviandoFavicon,
            className: "px-4 py-2 rounded-lg text-sm font-medium bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-50",
            children: salvando ? "Salvando..." : "Salvar"
          }
        )
      ] })
    ] })
  ] });
}

// js/landing-pages/src/LandingPagesLista.jsx
import { Fragment as Fragment3, jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
var STATUS_ESTILO = {
  rascunho: "bg-gray-100 text-gray-600",
  publicada: "bg-emerald-100 text-emerald-700",
  pausada: "bg-amber-100 text-amber-700"
};
var STATUS_LABEL = { rascunho: "Rascunho", publicada: "Publicada", pausada: "Pausada" };
function AvatarIniciais({ nome }) {
  const iniciais = (nome ?? "?").split(" ").slice(0, 2).map((p) => p[0]).join("").toUpperCase();
  return /* @__PURE__ */ jsx6("div", { className: "w-5 h-5 text-[10px] rounded-full bg-violet-100 text-violet-700 font-semibold flex items-center justify-center shrink-0", children: iniciais });
}
function LandingPagesLista() {
  const navigate = useNavigate();
  const { rotaPainel } = getConfig();
  const urlDaPagina = useUrlPublica();
  const Avatar = getConfig().Avatar || AvatarIniciais;
  const [itens, setItens] = useState6([]);
  const [carregando2, setCarregando] = useState6(true);
  const [modalCriar, setModalCriar] = useState6(false);
  const [modalConfig, setModalConfig] = useState6(false);
  const [copiado, setCopiado] = useState6(null);
  const [empresas, setEmpresas] = useState6([]);
  const [empresaSel, setEmpresaSel] = useState6("todas");
  function carregar3() {
    setCarregando(true);
    listarLandingPages().then(setItens).catch(() => {
    }).finally(() => setCarregando(false));
    listarEmpresas().then(setEmpresas).catch(() => {
    });
  }
  useEffect7(() => {
    carregar3();
  }, []);
  const empresaConfig = empresaSel === "todas" ? 1 : empresaSel;
  const visiveis = empresaSel === "todas" ? itens : itens.filter((lp) => (lp.empresa_id || 1) === empresaSel);
  const nomeEmpresa = (id) => empresas.find((e) => e.id === id)?.nome;
  async function handleNovaEmpresa() {
    const nome = window.prompt("Nome da nova empresa (ex: Instituto Otovida):");
    if (!nome?.trim()) return;
    try {
      const nova = await criarEmpresa(nome.trim());
      carregar3();
      setEmpresaSel(nova.id);
      setModalConfig(true);
    } catch (e) {
      alert(e.message);
    }
  }
  async function handlePublicarPausar(lp) {
    try {
      if (lp.status === "publicada") await pausarLandingPage(lp.id);
      else await publicarLandingPage(lp.id);
      carregar3();
    } catch (e) {
      alert(e.message);
    }
  }
  async function handleDuplicar(lp) {
    try {
      const nova = await duplicarLandingPage(lp.id);
      carregar3();
      navigate(`${rotaPainel}/${nova.id}`);
    } catch (e) {
      alert(e.message);
    }
  }
  async function handleExcluir(lp) {
    if (!window.confirm(`Excluir "${lp.nome}"? Essa a\xE7\xE3o n\xE3o pode ser desfeita.`)) return;
    try {
      await deletarLandingPage(lp.id);
      carregar3();
    } catch (e) {
      alert(e.message);
    }
  }
  function copiarLink(slug) {
    navigator.clipboard?.writeText(urlDaPagina(slug, itens.find((i) => i.slug === slug)?.empresa_id || 1));
    setCopiado(slug);
    setTimeout(() => setCopiado(null), 1500);
  }
  return /* @__PURE__ */ jsxs6("div", { className: "min-h-full bg-gray-50", children: [
    /* @__PURE__ */ jsx6("div", { className: "bg-white border-b border-gray-200 px-4 sm:px-6 py-4", children: /* @__PURE__ */ jsxs6("div", { className: "max-w-5xl mx-auto flex items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxs6("div", { className: "flex items-center gap-2.5 min-w-0", children: [
        /* @__PURE__ */ jsx6("div", { className: "p-2 rounded-xl bg-violet-50 shrink-0", children: /* @__PURE__ */ jsx6(Rocket, { size: 18, className: "text-violet-600", strokeWidth: 2 }) }),
        /* @__PURE__ */ jsxs6("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsx6("h1", { className: "text-base font-bold text-gray-900 leading-tight", children: "Landing Pages" }),
          /* @__PURE__ */ jsx6("p", { className: "text-xs text-gray-400 hidden sm:block", children: "P\xE1ginas de captura por template" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs6("div", { className: "flex items-center gap-2 shrink-0", children: [
        /* @__PURE__ */ jsxs6(
          "button",
          {
            onClick: () => setModalConfig(true),
            className: "flex items-center gap-2 border border-gray-200 bg-white text-gray-700 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors",
            children: [
              /* @__PURE__ */ jsx6(Settings, { size: 15 }),
              /* @__PURE__ */ jsx6("span", { className: "hidden sm:inline", children: "Configura\xE7\xF5es" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs6(
          "button",
          {
            onClick: () => setModalCriar(true),
            className: "flex items-center gap-2 bg-violet-600 text-white px-3 sm:px-4 py-2 rounded-lg text-sm font-medium hover:bg-violet-700 transition-colors shrink-0",
            children: [
              /* @__PURE__ */ jsx6(Plus2, { size: 15, strokeWidth: 2.5 }),
              /* @__PURE__ */ jsx6("span", { className: "hidden sm:inline", children: "Nova landing page" }),
              /* @__PURE__ */ jsx6("span", { className: "sm:hidden", children: "Nova" })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs6("div", { className: "max-w-5xl mx-auto p-4 sm:p-6", children: [
      empresas.length > 1 && /* @__PURE__ */ jsxs6("div", { className: "flex flex-wrap items-center gap-2 mb-4", children: [
        /* @__PURE__ */ jsx6(Building2, { size: 15, className: "text-gray-400" }),
        [{ id: "todas", nome: "Todas" }, ...empresas].map((e) => /* @__PURE__ */ jsx6(
          "button",
          {
            onClick: () => setEmpresaSel(e.id),
            className: `px-3 py-1 rounded-full text-xs font-medium border transition-colors ${empresaSel === e.id ? "bg-violet-600 text-white border-violet-600" : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"}`,
            children: e.nome
          },
          e.id
        )),
        /* @__PURE__ */ jsx6("button", { onClick: handleNovaEmpresa, className: "px-3 py-1 rounded-full text-xs font-medium border border-dashed border-gray-300 text-gray-500 hover:text-violet-600 hover:border-violet-400", children: "+ Empresa" })
      ] }),
      empresas.length <= 1 && !carregando2 && /* @__PURE__ */ jsx6("div", { className: "mb-4", children: /* @__PURE__ */ jsx6("button", { onClick: handleNovaEmpresa, className: "text-xs font-medium text-gray-400 hover:text-violet-600", children: "+ Adicionar outra empresa" }) }),
      carregando2 ? /* @__PURE__ */ jsx6("p", { className: "text-sm text-gray-400 text-center py-10", children: "Carregando..." }) : visiveis.length === 0 ? /* @__PURE__ */ jsxs6("div", { className: "text-center py-16", children: [
        /* @__PURE__ */ jsx6(Rocket, { size: 32, className: "mx-auto text-gray-300 mb-3" }),
        /* @__PURE__ */ jsx6("p", { className: "text-sm text-gray-500", children: "Nenhuma landing page ainda." }),
        /* @__PURE__ */ jsx6("button", { onClick: () => setModalCriar(true), className: "mt-3 text-sm font-medium text-violet-600 hover:text-violet-700", children: "Criar a primeira" })
      ] }) : /* @__PURE__ */ jsx6("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: visiveis.map((lp) => /* @__PURE__ */ jsxs6("div", { className: "bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxs6("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxs6(
            "button",
            {
              onClick: () => navigate(`${rotaPainel}/${lp.id}`),
              className: "text-left min-w-0",
              children: [
                /* @__PURE__ */ jsx6("p", { className: "text-sm font-semibold text-gray-900 truncate hover:text-violet-600", children: lp.nome }),
                /* @__PURE__ */ jsx6("p", { className: "text-xs text-gray-400 truncate", children: semProtocolo(urlDaPagina(lp.slug, lp.empresa_id)) }),
                empresas.length > 1 && /* @__PURE__ */ jsx6("p", { className: "text-[11px] text-gray-400 truncate", children: nomeEmpresa(lp.empresa_id || 1) })
              ]
            }
          ),
          /* @__PURE__ */ jsx6("span", { className: `text-[11px] font-medium px-2 py-0.5 rounded-full shrink-0 ${STATUS_ESTILO[lp.status]}`, children: STATUS_LABEL[lp.status] })
        ] }),
        /* @__PURE__ */ jsxs6("div", { className: "flex items-center gap-4 text-xs text-gray-500", children: [
          /* @__PURE__ */ jsxs6("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsx6(Eye2, { size: 13 }),
            " ",
            lp.visualizacoes
          ] }),
          /* @__PURE__ */ jsxs6("span", { className: "flex items-center gap-1", title: "Cliques no WhatsApp", children: [
            /* @__PURE__ */ jsx6(MessageCircle2, { size: 13 }),
            " ",
            lp.cliques_whatsapp ?? 0
          ] }),
          /* @__PURE__ */ jsxs6("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsx6(Users, { size: 13 }),
            " ",
            lp.total_leads
          ] }),
          lp.criado_por_nome && /* @__PURE__ */ jsx6("span", { className: "flex items-center gap-1.5 ml-auto", children: /* @__PURE__ */ jsx6(Avatar, { nome: lp.criado_por_nome, fotoUrl: lp.criado_por_foto_url, size: "xs" }) })
        ] }),
        /* @__PURE__ */ jsxs6("div", { className: "flex items-center gap-1.5 pt-2 border-t border-gray-100", children: [
          /* @__PURE__ */ jsx6(
            "button",
            {
              onClick: () => handlePublicarPausar(lp),
              title: lp.status === "publicada" ? "Pausar" : "Publicar",
              className: "p-1.5 rounded-lg hover:bg-gray-100 text-gray-500",
              children: lp.status === "publicada" ? /* @__PURE__ */ jsx6(Pause, { size: 14 }) : /* @__PURE__ */ jsx6(Play, { size: 14 })
            }
          ),
          lp.status === "publicada" && /* @__PURE__ */ jsxs6(Fragment3, { children: [
            /* @__PURE__ */ jsx6("button", { onClick: () => copiarLink(lp.slug), title: "Copiar link", className: "p-1.5 rounded-lg hover:bg-gray-100 text-gray-500", children: copiado === lp.slug ? /* @__PURE__ */ jsx6(Check, { size: 14, className: "text-emerald-600" }) : /* @__PURE__ */ jsx6(Copy, { size: 14 }) }),
            /* @__PURE__ */ jsx6("a", { href: urlDaPagina(lp.slug, lp.empresa_id), target: "_blank", rel: "noopener noreferrer", title: "Abrir p\xE1gina", className: "p-1.5 rounded-lg hover:bg-gray-100 text-gray-500", children: /* @__PURE__ */ jsx6(ExternalLink, { size: 14 }) })
          ] }),
          /* @__PURE__ */ jsx6("button", { onClick: () => handleDuplicar(lp), title: "Duplicar", className: "p-1.5 rounded-lg hover:bg-gray-100 text-gray-500", children: /* @__PURE__ */ jsx6(CopyPlus, { size: 14 }) }),
          /* @__PURE__ */ jsx6("button", { onClick: () => handleExcluir(lp), title: "Excluir", className: "p-1.5 rounded-lg hover:bg-red-50 text-red-500 ml-auto", children: /* @__PURE__ */ jsx6(Trash22, { size: 14 }) })
        ] })
      ] }, lp.id)) })
    ] }),
    modalConfig && /* @__PURE__ */ jsx6(ModalConfiguracoes, { empresaId: empresaConfig, onClose: () => {
      setModalConfig(false);
      carregar3();
    } }),
    modalCriar && /* @__PURE__ */ jsx6(
      ModalEscolherTemplate,
      {
        empresas,
        empresaInicial: empresaConfig,
        onClose: () => setModalCriar(false),
        onCriado: (lp) => navigate(`${rotaPainel}/${lp.id}`)
      }
    )
  ] });
}
function ModalEscolherTemplate({ onClose, onCriado, empresas = [], empresaInicial = 1 }) {
  const [nome, setNome] = useState6("");
  const [empresaId, setEmpresaId] = useState6(empresaInicial);
  const [templateId, setTemplateId] = useState6(null);
  const [salvando, setSalvando] = useState6(false);
  const [erro, setErro] = useState6("");
  async function handleCriar() {
    if (!nome.trim() || !templateId) return;
    setSalvando(true);
    setErro("");
    try {
      const lp = await criarLandingPage({ nome: nome.trim(), template: templateId, empresa_id: empresaId });
      onCriado(lp);
    } catch (e) {
      setErro(e.message);
    } finally {
      setSalvando(false);
    }
  }
  return /* @__PURE__ */ jsxs6("div", { className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4", children: [
    /* @__PURE__ */ jsx6("div", { className: "absolute inset-0 bg-black/50 backdrop-blur-sm", onClick: onClose }),
    /* @__PURE__ */ jsxs6("div", { className: "relative bg-white w-full sm:max-w-xl sm:rounded-2xl rounded-t-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]", children: [
      /* @__PURE__ */ jsxs6("div", { className: "flex items-center justify-between px-5 py-4 border-b border-gray-100", children: [
        /* @__PURE__ */ jsx6("h2", { className: "text-base font-bold text-gray-900", children: "Nova landing page" }),
        /* @__PURE__ */ jsx6("button", { onClick: onClose, className: "p-1.5 rounded-lg hover:bg-gray-100 text-gray-400", children: /* @__PURE__ */ jsx6(X2, { size: 18 }) })
      ] }),
      /* @__PURE__ */ jsxs6("div", { className: "p-5 overflow-y-auto space-y-4", children: [
        /* @__PURE__ */ jsxs6("div", { children: [
          /* @__PURE__ */ jsx6("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Nome da p\xE1gina" }),
          /* @__PURE__ */ jsx6(
            "input",
            {
              value: nome,
              onChange: (e) => setNome(e.target.value),
              placeholder: "Ex: Promo\xE7\xE3o Dia das M\xE3es",
              className: "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
            }
          )
        ] }),
        empresas.length > 1 && /* @__PURE__ */ jsxs6("div", { children: [
          /* @__PURE__ */ jsx6("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Empresa" }),
          /* @__PURE__ */ jsx6("select", { value: empresaId, onChange: (e) => setEmpresaId(Number(e.target.value)), className: "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-400", children: empresas.map((e) => /* @__PURE__ */ jsx6("option", { value: e.id, children: e.nome }, e.id)) })
        ] }),
        /* @__PURE__ */ jsxs6("div", { children: [
          /* @__PURE__ */ jsx6("label", { className: "text-xs font-medium text-gray-500 mb-2 block", children: "Escolha um template" }),
          /* @__PURE__ */ jsx6("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: TEMPLATE_LIST.map((t) => /* @__PURE__ */ jsxs6(
            "button",
            {
              onClick: () => setTemplateId(t.id),
              className: `text-left rounded-xl border-2 p-3 transition-colors ${templateId === t.id ? "border-violet-500 bg-violet-50" : "border-gray-200 hover:border-gray-300"}`,
              children: [
                /* @__PURE__ */ jsx6(TemplateCardPreview, { templateId: t.id }),
                /* @__PURE__ */ jsx6("p", { className: "text-sm font-semibold text-gray-900 mt-2", children: t.nome }),
                /* @__PURE__ */ jsx6("p", { className: "text-xs text-gray-500 mt-0.5", children: t.descricao })
              ]
            },
            t.id
          )) })
        ] }),
        erro && /* @__PURE__ */ jsx6("p", { className: "text-xs text-red-600", children: erro })
      ] }),
      /* @__PURE__ */ jsxs6("div", { className: "px-5 py-4 border-t border-gray-100 flex justify-end gap-2", children: [
        /* @__PURE__ */ jsx6("button", { type: "button", onClick: onClose, className: "px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100", children: "Cancelar" }),
        /* @__PURE__ */ jsx6(
          "button",
          {
            type: "button",
            onClick: handleCriar,
            disabled: !nome.trim() || !templateId || salvando,
            className: "px-4 py-2 rounded-lg text-sm font-medium bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-50",
            children: salvando ? "Criando..." : "Criar e editar"
          }
        )
      ] })
    ] })
  ] });
}

// js/landing-pages/src/LandingPageEditor.jsx
import { useEffect as useEffect8, useState as useState7, useRef as useRef4, useCallback } from "react";
import { useParams, useNavigate as useNavigate2 } from "react-router-dom";
import { ArrowLeft, Save, Play as Play2, Pause as Pause2, Copy as Copy2, Check as Check2, Upload as Upload2, X as X3, Plus as Plus3, Trash2 as Trash23, Smartphone, Tablet, Monitor } from "lucide-react";
import { Fragment as Fragment4, jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
function LandingPageEditor() {
  const { id } = useParams();
  const navigate = useNavigate2();
  const { rotaPainel } = getConfig();
  const urlDaPagina = useUrlPublica();
  const [lp, setLp] = useState7(null);
  const [nome, setNome] = useState7("");
  const [conteudo, setConteudo] = useState7({});
  const [carregando2, setCarregando] = useState7(true);
  const [salvando, setSalvando] = useState7(false);
  const [copiado, setCopiado] = useState7(false);
  const saveTimeout = useRef4(null);
  const [configuracoes, setConfiguracoes] = useState7(null);
  const [dispositivo, setDispositivo] = useState7("celular");
  const [empresas, setEmpresas] = useState7([]);
  useEffect8(() => {
    listarEmpresas().then(setEmpresas).catch(() => {
    });
  }, []);
  const empresaDaPagina = lp?.empresa_id || 1;
  useEffect8(() => {
    if (!lp) return;
    obterConfiguracoes(empresaDaPagina).then(setConfiguracoes).catch(() => {
    });
  }, [!!lp, empresaDaPagina]);
  useEffect8(() => {
    obterLandingPage(id).then((data) => {
      definirPaginaDasAvaliacoes(data.slug);
      setLp(data);
      setNome(data.nome);
      setConteudo(data.conteudo || {});
    }).catch(() => {
    }).finally(() => setCarregando(false));
  }, [id]);
  const salvar = useCallback((novoNome, novoConteudo) => {
    setSalvando(true);
    atualizarLandingPage(id, { nome: novoNome, conteudo: novoConteudo }).then(setLp).catch(() => {
    }).finally(() => setSalvando(false));
  }, [id]);
  function agendarSalvar(novoNome, novoConteudo) {
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(() => salvar(novoNome, novoConteudo), 900);
  }
  function handleCampoChange(chave, valor) {
    const novo = { ...conteudo, [chave]: valor };
    setConteudo(novo);
    agendarSalvar(nome, novo);
  }
  function handleNomeChange(valor) {
    setNome(valor);
    agendarSalvar(valor, conteudo);
  }
  async function handlePublicarPausar() {
    try {
      const atualizado = lp.status === "publicada" ? await pausarLandingPage(id) : await publicarLandingPage(id);
      setLp(atualizado);
    } catch (e) {
      alert(e.message);
    }
  }
  function copiarLink() {
    navigator.clipboard?.writeText(urlDaPagina(lp.slug, empresaDaPagina));
    setCopiado(true);
    setTimeout(() => setCopiado(false), 1500);
  }
  if (carregando2) return /* @__PURE__ */ jsx7("div", { className: "p-10 text-center text-sm text-gray-400", children: "Carregando..." });
  if (!lp) return /* @__PURE__ */ jsx7("div", { className: "p-10 text-center text-sm text-gray-400", children: "Landing page n\xE3o encontrada." });
  const template = LANDING_PAGE_TEMPLATES[lp.template];
  return /* @__PURE__ */ jsxs7("div", { className: "min-h-full bg-gray-50 flex flex-col", children: [
    /* @__PURE__ */ jsx7("div", { className: "bg-white border-b border-gray-200 px-4 sm:px-6 py-3 sticky top-0 z-10", children: /* @__PURE__ */ jsxs7("div", { className: "max-w-6xl mx-auto flex items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxs7("div", { className: "flex items-center gap-2 min-w-0", children: [
        /* @__PURE__ */ jsx7("button", { onClick: () => navigate(rotaPainel), className: "p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 shrink-0", children: /* @__PURE__ */ jsx7(ArrowLeft, { size: 18 }) }),
        /* @__PURE__ */ jsx7(
          "input",
          {
            value: nome,
            onChange: (e) => handleNomeChange(e.target.value),
            className: "text-sm font-semibold text-gray-900 bg-transparent border-none focus:outline-none focus:ring-0 min-w-0 truncate"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs7("div", { className: "flex items-center gap-2 shrink-0", children: [
        /* @__PURE__ */ jsx7("span", { className: "text-xs text-gray-400 hidden sm:inline", children: salvando ? "Salvando..." : "Salvo" }),
        lp.status === "publicada" && /* @__PURE__ */ jsx7("button", { onClick: copiarLink, className: "p-1.5 rounded-lg hover:bg-gray-100 text-gray-500", title: "Copiar link p\xFAblico", children: copiado ? /* @__PURE__ */ jsx7(Check2, { size: 16, className: "text-emerald-600" }) : /* @__PURE__ */ jsx7(Copy2, { size: 16 }) }),
        /* @__PURE__ */ jsx7(
          "button",
          {
            onClick: handlePublicarPausar,
            className: `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${lp.status === "publicada" ? "bg-amber-100 text-amber-700 hover:bg-amber-200" : "bg-emerald-600 text-white hover:bg-emerald-700"}`,
            children: lp.status === "publicada" ? /* @__PURE__ */ jsxs7(Fragment4, { children: [
              /* @__PURE__ */ jsx7(Pause2, { size: 14 }),
              " Pausar"
            ] }) : /* @__PURE__ */ jsxs7(Fragment4, { children: [
              /* @__PURE__ */ jsx7(Play2, { size: 14 }),
              " Publicar"
            ] })
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs7("div", { className: "flex-1 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-6 p-4 sm:p-6", children: [
      /* @__PURE__ */ jsxs7("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsx7(CamposPagina, { lp, nome, onNomeChange: handleNomeChange, onSalvo: setLp, urlDaPagina: (slug) => urlDaPagina(slug, empresaDaPagina), empresas }),
        template.secoes?.length > 0 && /* @__PURE__ */ jsxs7("div", { children: [
          /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Se\xE7\xE3o de contato" }),
          /* @__PURE__ */ jsx7(
            "select",
            {
              value: secaoContatoDaPagina(lp.template, conteudo) || "",
              onChange: (e) => handleCampoChange("secao_contato", e.target.value),
              className: "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-400",
              children: template.secoes.map((sec) => /* @__PURE__ */ jsx7("option", { value: sec.id, children: sec.nome }, sec.id))
            }
          ),
          /* @__PURE__ */ jsx7("p", { className: "text-xs text-gray-400 mt-1", children: 'Para onde a p\xE1gina rola quando o bot\xE3o do menu est\xE1 configurado para "levar \xE0 se\xE7\xE3o de contato".' })
        ] }),
        template.campos.map((campo) => /* @__PURE__ */ jsx7(CampoEditor, { campo, valor: conteudo[campo.chave], onChange: (v) => handleCampoChange(campo.chave, v) }, campo.chave))
      ] }),
      /* @__PURE__ */ jsxs7("div", { className: "mt-4 lg:mt-0", children: [
        /* @__PURE__ */ jsxs7("div", { className: "flex items-center justify-between gap-2 mb-2", children: [
          /* @__PURE__ */ jsx7("p", { className: "text-xs font-medium text-gray-500", children: "Pr\xE9-visualiza\xE7\xE3o" }),
          template.responsivoPorContainer && /* @__PURE__ */ jsx7(SeletorDispositivo, { valor: dispositivo, onChange: setDispositivo })
        ] }),
        /* @__PURE__ */ jsxs7("div", { className: "bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden", children: [
          /* @__PURE__ */ jsxs7("div", { className: "bg-gray-100 px-3 py-2 flex items-center gap-1.5 border-b border-gray-200", children: [
            /* @__PURE__ */ jsx7("span", { className: "w-2.5 h-2.5 rounded-full bg-red-300" }),
            /* @__PURE__ */ jsx7("span", { className: "w-2.5 h-2.5 rounded-full bg-yellow-300" }),
            /* @__PURE__ */ jsx7("span", { className: "w-2.5 h-2.5 rounded-full bg-green-300" })
          ] }),
          /* @__PURE__ */ jsx7("div", { className: "max-h-[70vh] overflow-y-auto overflow-x-hidden", children: /* @__PURE__ */ jsx7(MolduraDispositivo, { largura: template.responsivoPorContainer ? LARGURA_DISPOSITIVO[dispositivo] : null, children: /* @__PURE__ */ jsx7(
            MolduraLandingPage,
            {
              configuracoes,
              preview: true,
              secaoContato: secaoContatoDaPagina(lp.template, conteudo),
              coresPagina: coresDaPagina(lp.template, conteudo),
              mensagemPagina: conteudo?.whatsapp_mensagem,
              ctaTextoPagina: conteudo?.menu_cta_texto,
              porContainer: Boolean(template.responsivoPorContainer),
              children: /* @__PURE__ */ jsx7(template.Render, { conteudo })
            }
          ) }) })
        ] })
      ] })
    ] })
  ] });
}
var LARGURA_DISPOSITIVO = { celular: 390, tablet: 820, desktop: 1280 };
var DISPOSITIVOS = [
  { id: "celular", nome: "Celular", Icone: Smartphone },
  { id: "tablet", nome: "Tablet", Icone: Tablet },
  { id: "desktop", nome: "Desktop", Icone: Monitor }
];
function SeletorDispositivo({ valor, onChange }) {
  return /* @__PURE__ */ jsx7("div", { className: "flex items-center gap-0.5 rounded-lg bg-gray-100 p-0.5", children: DISPOSITIVOS.map(({ id, nome, Icone }) => /* @__PURE__ */ jsxs7(
    "button",
    {
      type: "button",
      onClick: () => onChange(id),
      title: nome,
      className: `flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${valor === id ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`,
      children: [
        /* @__PURE__ */ jsx7(Icone, { size: 13 }),
        /* @__PURE__ */ jsx7("span", { className: "hidden sm:inline", children: nome })
      ]
    },
    id
  )) });
}
function MolduraDispositivo({ largura, children }) {
  const ref = useRef4(null);
  const [disponivel, setDisponivel] = useState7(0);
  useEffect8(() => {
    const el = ref.current;
    if (!el || !largura) return;
    const medir = () => setDisponivel(el.clientWidth);
    medir();
    const obs = new ResizeObserver(medir);
    obs.observe(el);
    return () => obs.disconnect();
  }, [largura]);
  if (!largura) return children;
  const zoom = disponivel ? Math.min(1, disponivel / largura) : 1;
  return /* @__PURE__ */ jsx7("div", { ref, className: "w-full", children: /* @__PURE__ */ jsx7("div", { style: { width: largura, zoom, margin: "0 auto" }, children }) });
}
function normalizarSlug(texto, final = false) {
  let s = (texto || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  if (final) s = s.replace(/^-+|-+$/g, "").slice(0, 80);
  return s;
}
function CamposPagina({ lp, nome, onNomeChange, onSalvo, urlDaPagina, empresas = [] }) {
  const [slug, setSlug] = useState7(lp.slug);
  const [salvandoSlug, setSalvandoSlug] = useState7(false);
  const [erroSlug, setErroSlug] = useState7("");
  const slugFinal = normalizarSlug(slug, true);
  const mudou = slugFinal && slugFinal !== lp.slug;
  async function salvarSlug() {
    if (!mudou || salvandoSlug) return;
    setSalvandoSlug(true);
    setErroSlug("");
    try {
      const atualizado = await atualizarLandingPage(lp.id, { slug: slugFinal });
      onSalvo(atualizado);
      setSlug(atualizado.slug);
    } catch (e) {
      setErroSlug(e.message);
    } finally {
      setSalvandoSlug(false);
    }
  }
  return /* @__PURE__ */ jsxs7("div", { className: "rounded-lg border border-gray-200 bg-white p-3 space-y-3", children: [
    /* @__PURE__ */ jsxs7("div", { children: [
      /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Nome da p\xE1gina" }),
      /* @__PURE__ */ jsx7(
        "input",
        {
          value: nome,
          onChange: (e) => onNomeChange(e.target.value),
          placeholder: "Ex: Promo\xE7\xE3o Dia das M\xE3es",
          className: "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
        }
      )
    ] }),
    empresas.length > 1 && /* @__PURE__ */ jsxs7("div", { children: [
      /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Empresa (logo, WhatsApp, menu e dom\xEDnio v\xEAm dela)" }),
      /* @__PURE__ */ jsx7(
        "select",
        {
          value: lp.empresa_id || 1,
          onChange: (e) => atualizarLandingPage(lp.id, { empresa_id: Number(e.target.value) }).then(onSalvo).catch((err) => alert(err.message)),
          className: "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-400",
          children: empresas.map((e) => /* @__PURE__ */ jsx7("option", { value: e.id, children: e.nome }, e.id))
        }
      )
    ] }),
    /* @__PURE__ */ jsxs7("div", { children: [
      /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Endere\xE7o da p\xE1gina" }),
      /* @__PURE__ */ jsxs7("div", { className: "flex flex-col sm:flex-row gap-2", children: [
        /* @__PURE__ */ jsxs7("div", { className: "flex flex-1 min-w-0 items-center rounded-lg border border-gray-200 focus-within:ring-2 focus-within:ring-violet-400", children: [
          /* @__PURE__ */ jsx7("span", { className: "pl-3 text-sm text-gray-400 whitespace-nowrap truncate max-w-[60%]", children: semProtocolo(urlDaPagina("")) }),
          /* @__PURE__ */ jsx7(
            "input",
            {
              value: slug,
              onChange: (e) => {
                setSlug(normalizarSlug(e.target.value));
                setErroSlug("");
              },
              onKeyDown: (e) => {
                if (e.key === "Enter") salvarSlug();
              },
              placeholder: "promocao-dia-das-maes",
              className: "flex-1 min-w-0 bg-transparent px-1 py-2 text-sm focus:outline-none"
            }
          )
        ] }),
        /* @__PURE__ */ jsx7(
          "button",
          {
            type: "button",
            onClick: salvarSlug,
            disabled: !mudou || salvandoSlug,
            className: "px-3 py-2 rounded-lg text-sm font-medium bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-40 shrink-0",
            children: salvandoSlug ? "Salvando..." : "Salvar endere\xE7o"
          }
        )
      ] }),
      erroSlug && /* @__PURE__ */ jsx7("p", { className: "text-xs text-red-600 mt-1", children: erroSlug }),
      !erroSlug && mudou && lp.status === "publicada" && /* @__PURE__ */ jsx7("p", { className: "text-xs text-amber-700 mt-1", children: "A p\xE1gina est\xE1 publicada: links j\xE1 divulgados com o endere\xE7o antigo v\xE3o parar de funcionar." }),
      /* @__PURE__ */ jsx7("p", { className: "text-xs text-gray-400 mt-1 break-all", children: urlDaPagina(slugFinal || lp.slug) })
    ] }),
    /* @__PURE__ */ jsx7(MetaCampos, { lp, nome, onSalvo })
  ] });
}
function MetaCampos({ lp, nome, onSalvo }) {
  const [metaTitulo, setMetaTitulo] = useState7(lp.meta_titulo || "");
  const [metaDescricao, setMetaDescricao] = useState7(lp.meta_descricao || "");
  const timeout = useRef4(null);
  function agendar(novoTitulo, novaDescricao) {
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => {
      atualizarLandingPage(lp.id, { meta_titulo: novoTitulo, meta_descricao: novaDescricao }).then(onSalvo).catch(() => {
      });
    }, 900);
  }
  return /* @__PURE__ */ jsxs7(Fragment4, { children: [
    /* @__PURE__ */ jsxs7("div", { children: [
      /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "T\xEDtulo da p\xE1gina (aba do navegador)" }),
      /* @__PURE__ */ jsx7(
        "input",
        {
          value: metaTitulo,
          onChange: (e) => {
            setMetaTitulo(e.target.value);
            agendar(e.target.value, metaDescricao);
          },
          placeholder: nome || "Ex: Promo\xE7\xE3o de inverno",
          maxLength: 200,
          className: "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
        }
      ),
      /* @__PURE__ */ jsx7("p", { className: "text-xs text-gray-400 mt-1", children: "Tamb\xE9m aparece no Google. Em branco, a aba mostra o nome da p\xE1gina." })
    ] }),
    /* @__PURE__ */ jsxs7("div", { children: [
      /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: "Descri\xE7\xE3o da p\xE1gina" }),
      /* @__PURE__ */ jsx7(
        "textarea",
        {
          value: metaDescricao,
          onChange: (e) => {
            setMetaDescricao(e.target.value);
            agendar(metaTitulo, e.target.value);
          },
          placeholder: "Descri\xE7\xE3o curta que aparece no Google",
          maxLength: 400,
          rows: 2,
          className: "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none"
        }
      )
    ] })
  ] });
}
function CampoEditor({ campo, valor, onChange }) {
  if (campo.tipo === "texto_curto") {
    return /* @__PURE__ */ jsxs7("div", { children: [
      /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: campo.label }),
      /* @__PURE__ */ jsx7(
        "input",
        {
          value: valor ?? campo.padrao ?? "",
          onChange: (e) => onChange(e.target.value),
          placeholder: campo.placeholder || campo.padrao,
          className: "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
        }
      )
    ] });
  }
  if (campo.tipo === "texto_longo") {
    return /* @__PURE__ */ jsxs7("div", { children: [
      /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: campo.label }),
      /* @__PURE__ */ jsx7(
        "textarea",
        {
          value: valor ?? campo.padrao ?? "",
          onChange: (e) => onChange(e.target.value),
          placeholder: campo.placeholder || campo.padrao,
          rows: 4,
          className: "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none"
        }
      )
    ] });
  }
  if (campo.tipo === "imagem") {
    return /* @__PURE__ */ jsx7(CampoImagem, { campo, valor, onChange });
  }
  if (campo.tipo === "lista") {
    return /* @__PURE__ */ jsx7(CampoLista, { campo, valor, onChange });
  }
  if (campo.tipo === "lista_faq") {
    return /* @__PURE__ */ jsx7(CampoFaq, { campo, valor, onChange });
  }
  if (campo.tipo === "cor") {
    return /* @__PURE__ */ jsx7(CampoCor, { campo, valor, onChange });
  }
  if (campo.tipo === "intensidade") {
    return /* @__PURE__ */ jsx7(CampoIntensidade, { campo, valor, onChange });
  }
  if (campo.tipo === "opcoes") {
    return /* @__PURE__ */ jsx7(CampoOpcoes, { campo, valor, onChange });
  }
  if (campo.tipo === "bloco") {
    return /* @__PURE__ */ jsx7(CampoBloco, { campo, valor, onChange });
  }
  if (campo.tipo === "lista_features") {
    return /* @__PURE__ */ jsx7(CampoListaFeatures, { campo, valor, onChange });
  }
  if (campo.tipo === "lista_depoimentos") {
    return /* @__PURE__ */ jsx7(CampoListaDepoimentos, { campo, valor, onChange });
  }
  return null;
}
function CampoOpcoes({ campo, valor, onChange }) {
  const atual = campo.opcoes.some(([v]) => v === valor) ? valor : campo.padrao;
  return /* @__PURE__ */ jsxs7("div", { children: [
    /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: campo.label }),
    /* @__PURE__ */ jsx7("div", { className: "flex flex-wrap gap-2", children: campo.opcoes.map(([v, rotulo]) => /* @__PURE__ */ jsx7(
      "button",
      {
        type: "button",
        onClick: () => onChange(v),
        className: `flex-1 min-w-[8rem] rounded-lg border-2 px-3 py-2 text-sm font-medium leading-tight transition-colors ${atual === v ? "border-violet-500 bg-violet-50 text-violet-700" : "border-gray-200 text-gray-600 hover:border-gray-300"}`,
        children: rotulo
      },
      v
    )) }),
    campo.ajuda && /* @__PURE__ */ jsx7("p", { className: "text-xs text-gray-400 mt-1", children: campo.ajuda })
  ] });
}
function CampoIntensidade({ campo, valor, onChange }) {
  const atual = valor === void 0 || valor === null || valor === "" ? campo.padrao : Number(valor);
  return /* @__PURE__ */ jsxs7("div", { children: [
    /* @__PURE__ */ jsxs7("div", { className: "flex items-center justify-between mb-1", children: [
      /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500", children: campo.label }),
      /* @__PURE__ */ jsxs7("span", { className: "text-xs font-semibold text-gray-700 tabular-nums", children: [
        atual,
        campo.unidade || ""
      ] })
    ] }),
    /* @__PURE__ */ jsx7(
      "input",
      {
        type: "range",
        min: campo.min ?? 0,
        max: campo.max ?? 100,
        step: campo.passo ?? 1,
        value: atual,
        onChange: (e) => onChange(Number(e.target.value)),
        className: "w-full accent-violet-600",
        "aria-label": campo.label
      }
    ),
    /* @__PURE__ */ jsxs7("div", { className: "flex items-center justify-between text-[11px] text-gray-400", children: [
      /* @__PURE__ */ jsx7("span", { children: campo.rotuloMin }),
      atual !== campo.padrao && /* @__PURE__ */ jsxs7("button", { type: "button", onClick: () => onChange(campo.padrao), className: "text-violet-600 hover:text-violet-700", children: [
        "Voltar ao padr\xE3o (",
        campo.padrao,
        campo.unidade || "",
        ")"
      ] }),
      /* @__PURE__ */ jsx7("span", { children: campo.rotuloMax })
    ] })
  ] });
}
function CampoCor({ campo, valor, onChange }) {
  const cor = valor || campo.padrao || "#000000";
  return /* @__PURE__ */ jsxs7("div", { children: [
    /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: campo.label }),
    /* @__PURE__ */ jsxs7("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsx7(
        "input",
        {
          type: "color",
          value: cor,
          onChange: (e) => onChange(e.target.value),
          className: "w-10 h-9 rounded-lg border border-gray-200 cursor-pointer p-0.5"
        }
      ),
      /* @__PURE__ */ jsx7(
        "input",
        {
          value: cor,
          onChange: (e) => onChange(e.target.value),
          className: "flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
        }
      )
    ] })
  ] });
}
function CampoBloco({ campo, valor, onChange }) {
  const v = valor || {};
  const p = campo.padrao || {};
  const mostrar = (chave) => v[chave] ?? p[chave] ?? "";
  function set(chave, texto) {
    onChange({ ...v, [chave]: texto });
  }
  return /* @__PURE__ */ jsxs7("div", { className: "rounded-lg border border-gray-200 p-3 space-y-2", children: [
    /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 block", children: campo.label }),
    /* @__PURE__ */ jsx7(
      "input",
      {
        value: mostrar("titulo"),
        onChange: (e) => set("titulo", e.target.value),
        placeholder: "T\xEDtulo do bloco",
        className: "w-full rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-violet-400"
      }
    ),
    /* @__PURE__ */ jsx7(
      "textarea",
      {
        value: mostrar("texto"),
        onChange: (e) => set("texto", e.target.value),
        placeholder: "Texto (opcional)",
        rows: 2,
        className: "w-full rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none"
      }
    ),
    campo.semCta !== true && /* @__PURE__ */ jsxs7("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsx7(
        "input",
        {
          value: mostrar("cta_texto"),
          onChange: (e) => set("cta_texto", e.target.value),
          placeholder: "Texto do bot\xE3o (opcional)",
          className: "flex-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
        }
      ),
      /* @__PURE__ */ jsx7(
        "input",
        {
          value: mostrar("cta_url"),
          onChange: (e) => set("cta_url", e.target.value),
          placeholder: "Link (opcional)",
          className: "flex-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
        }
      )
    ] })
  ] });
}
function listaOuPadrao(valor, campo) {
  if (Array.isArray(valor) && valor.length > 0) return valor;
  return Array.isArray(campo.padrao) ? campo.padrao : [];
}
function CampoListaFeatures({ campo, valor, onChange }) {
  const itens = listaOuPadrao(valor, campo);
  const [enviando, setEnviando] = useState7(null);
  const inputIcone = useRef4(null);
  const alvoIcone = useRef4(null);
  async function handleIcone(file) {
    const i = alvoIcone.current;
    if (!file || i == null) return;
    setEnviando(i);
    try {
      const { url } = await uploadImagemLandingPage(file);
      atualizarItem(i, "icone_url", url);
    } catch (e) {
      alert(e.message);
    } finally {
      setEnviando(null);
      if (inputIcone.current) inputIcone.current.value = "";
    }
  }
  function atualizarItem(i, chave, texto) {
    const novo = [...itens];
    novo[i] = { ...novo[i] || {}, [chave]: texto };
    onChange(novo);
  }
  function removerItem(i) {
    onChange(itens.filter((_, idx) => idx !== i));
  }
  return /* @__PURE__ */ jsxs7("div", { children: [
    /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: campo.label }),
    /* @__PURE__ */ jsxs7("div", { className: "space-y-2", children: [
      itens.map((item, i) => /* @__PURE__ */ jsxs7("div", { className: "rounded-lg border border-gray-200 p-2.5 space-y-1.5", children: [
        /* @__PURE__ */ jsxs7("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsx7(
            IconeSelo,
            {
              item,
              IconePadrao: campo.icones?.[i % campo.icones.length],
              enviando: enviando === i,
              onTrocar: () => {
                alvoIcone.current = i;
                inputIcone.current?.click();
              },
              onRemover: () => atualizarItem(i, "icone_url", null)
            }
          ),
          /* @__PURE__ */ jsx7(
            "input",
            {
              value: item?.titulo || "",
              onChange: (e) => atualizarItem(i, "titulo", e.target.value),
              placeholder: campo.placeholderTitulo || "T\xEDtulo curto (ex: FEITO \xC0 M\xC3O)",
              className: "flex-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
            }
          ),
          /* @__PURE__ */ jsx7("button", { onClick: () => removerItem(i), className: "p-1.5 rounded-lg hover:bg-red-50 text-red-500 shrink-0", children: /* @__PURE__ */ jsx7(Trash23, { size: 14 }) })
        ] }),
        /* @__PURE__ */ jsx7(
          "textarea",
          {
            value: item?.descricao || "",
            onChange: (e) => atualizarItem(i, "descricao", e.target.value),
            placeholder: "Descri\xE7\xE3o curta",
            rows: 2,
            className: "w-full rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none"
          }
        )
      ] }, i)),
      /* @__PURE__ */ jsxs7(
        "button",
        {
          type: "button",
          onClick: () => onChange([...itens, { titulo: "", descricao: "" }]),
          className: "flex items-center gap-1.5 text-xs font-medium text-violet-600 hover:text-violet-700",
          children: [
            /* @__PURE__ */ jsx7(Plus3, { size: 13 }),
            " Adicionar"
          ]
        }
      ),
      /* @__PURE__ */ jsx7("p", { className: "text-xs text-gray-400", children: "Clique no \xEDcone para trocar. Use PNG com fundo transparente: qualquer tamanho \xE9 ajustado automaticamente." })
    ] }),
    /* @__PURE__ */ jsx7("input", { ref: inputIcone, type: "file", accept: "image/png,image/webp,image/jpeg", className: "hidden", onChange: (e) => handleIcone(e.target.files?.[0]) })
  ] });
}
function IconeSelo({ item, IconePadrao, enviando, onTrocar, onRemover }) {
  return /* @__PURE__ */ jsxs7("div", { className: "relative shrink-0", children: [
    /* @__PURE__ */ jsx7(
      "button",
      {
        type: "button",
        onClick: onTrocar,
        disabled: enviando,
        title: "Trocar \xEDcone",
        className: "flex items-center justify-center w-9 h-9 rounded-lg border border-dashed border-gray-300 bg-gray-50 text-gray-500 hover:border-violet-400 hover:text-violet-600",
        children: enviando ? /* @__PURE__ */ jsx7(Upload2, { size: 14, className: "animate-pulse" }) : item?.icone_url ? /* @__PURE__ */ jsx7("img", { src: item.icone_url, alt: "", className: "w-6 h-6 object-contain" }) : IconePadrao ? /* @__PURE__ */ jsx7(IconePadrao, { size: 18, strokeWidth: 1.75 }) : /* @__PURE__ */ jsx7(Upload2, { size: 14 })
      }
    ),
    item?.icone_url && !enviando && /* @__PURE__ */ jsx7(
      "button",
      {
        type: "button",
        onClick: onRemover,
        title: "Voltar ao \xEDcone padr\xE3o",
        className: "absolute -top-1.5 -right-1.5 bg-white rounded-full p-0.5 shadow border border-gray-200 text-gray-500 hover:text-red-600",
        children: /* @__PURE__ */ jsx7(X3, { size: 10 })
      }
    )
  ] });
}
function CampoListaDepoimentos({ campo, valor, onChange }) {
  const itens = listaOuPadrao(valor, campo);
  const [enviando, setEnviando] = useState7(null);
  const inputFoto = useRef4(null);
  const alvoFoto = useRef4(null);
  async function handleFoto(file) {
    const i = alvoFoto.current;
    if (!file || i == null) return;
    setEnviando(i);
    try {
      const { url } = await uploadImagemLandingPage(file);
      atualizarItem(i, "foto_url", url);
    } catch (e) {
      alert(e.message);
    } finally {
      setEnviando(null);
      if (inputFoto.current) inputFoto.current.value = "";
    }
  }
  function atualizarItem(i, chave, texto) {
    const novo = [...itens];
    novo[i] = { ...novo[i] || {}, [chave]: texto };
    onChange(novo);
  }
  function removerItem(i) {
    onChange(itens.filter((_, idx) => idx !== i));
  }
  return /* @__PURE__ */ jsxs7("div", { children: [
    /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: campo.label }),
    /* @__PURE__ */ jsxs7("div", { className: "space-y-2", children: [
      itens.map((item, i) => /* @__PURE__ */ jsxs7("div", { className: "rounded-lg border border-gray-200 p-2.5 space-y-1.5", children: [
        /* @__PURE__ */ jsxs7("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsx7(
            "textarea",
            {
              value: item?.texto || "",
              onChange: (e) => atualizarItem(i, "texto", e.target.value),
              placeholder: "Texto do depoimento",
              rows: 2,
              className: "flex-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none"
            }
          ),
          /* @__PURE__ */ jsx7("button", { onClick: () => removerItem(i), className: "p-1.5 rounded-lg hover:bg-red-50 text-red-500 shrink-0", children: /* @__PURE__ */ jsx7(Trash23, { size: 14 }) })
        ] }),
        /* @__PURE__ */ jsxs7("div", { className: "flex items-center gap-1.5", children: [
          campo.comFoto && /* @__PURE__ */ jsx7(
            "button",
            {
              type: "button",
              onClick: () => {
                alvoFoto.current = i;
                inputFoto.current?.click();
              },
              title: item?.foto_url ? "Trocar foto" : "Enviar foto",
              className: "relative w-9 h-9 rounded-full border border-dashed border-gray-300 overflow-hidden shrink-0 flex items-center justify-center text-gray-400 hover:border-violet-400",
              children: enviando === i ? /* @__PURE__ */ jsx7("span", { className: "text-[10px]", children: "..." }) : item?.foto_url ? /* @__PURE__ */ jsx7("img", { src: item.foto_url, alt: "", className: "w-full h-full object-cover" }) : /* @__PURE__ */ jsx7(Upload2, { size: 13 })
            }
          ),
          /* @__PURE__ */ jsx7(
            "input",
            {
              value: item?.nome || "",
              onChange: (e) => atualizarItem(i, "nome", e.target.value),
              placeholder: "Nome de quem falou",
              className: "flex-1 min-w-0 rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
            }
          ),
          campo.comFoto && item?.foto_url && /* @__PURE__ */ jsx7("button", { type: "button", onClick: () => atualizarItem(i, "foto_url", null), className: "text-xs text-red-500 hover:text-red-600 shrink-0", children: "Tirar foto" })
        ] })
      ] }, i)),
      campo.comFoto && /* @__PURE__ */ jsx7("input", { ref: inputFoto, type: "file", accept: "image/*", className: "hidden", onChange: (e) => handleFoto(e.target.files?.[0]) }),
      /* @__PURE__ */ jsxs7(
        "button",
        {
          type: "button",
          onClick: () => onChange([...itens, { texto: "", nome: "" }]),
          className: "flex items-center gap-1.5 text-xs font-medium text-violet-600 hover:text-violet-700",
          children: [
            /* @__PURE__ */ jsx7(Plus3, { size: 13 }),
            " Adicionar depoimento"
          ]
        }
      )
    ] })
  ] });
}
function CampoImagem({ campo, valor, onChange }) {
  const [enviando, setEnviando] = useState7(false);
  const inputRef = useRef4(null);
  async function handleFile(file) {
    if (!file) return;
    setEnviando(true);
    try {
      const { url } = await uploadImagemLandingPage(file);
      onChange(url);
    } catch (e) {
      alert(e.message);
    } finally {
      setEnviando(false);
    }
  }
  return /* @__PURE__ */ jsxs7("div", { children: [
    /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: campo.label }),
    valor ? /* @__PURE__ */ jsxs7("div", { className: "relative inline-block", children: [
      /* @__PURE__ */ jsx7("img", { src: valor, alt: "", className: "h-24 rounded-lg border border-gray-200 object-cover" }),
      /* @__PURE__ */ jsx7(
        "button",
        {
          onClick: () => onChange(null),
          className: "absolute -top-2 -right-2 bg-white rounded-full p-1 shadow border border-gray-200 text-gray-500 hover:text-red-600",
          children: /* @__PURE__ */ jsx7(X3, { size: 12 })
        }
      )
    ] }) : /* @__PURE__ */ jsxs7(
      "button",
      {
        type: "button",
        onClick: () => inputRef.current?.click(),
        disabled: enviando,
        className: "flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-gray-300 text-sm text-gray-500 hover:border-violet-400 hover:text-violet-600",
        children: [
          /* @__PURE__ */ jsx7(Upload2, { size: 14 }),
          enviando ? "Enviando..." : "Enviar imagem"
        ]
      }
    ),
    /* @__PURE__ */ jsx7("input", { ref: inputRef, type: "file", accept: "image/*", className: "hidden", onChange: (e) => handleFile(e.target.files?.[0]) })
  ] });
}
function CampoLista({ campo, valor, onChange }) {
  const itens = listaOuPadrao(valor, campo);
  function atualizarItem(i, texto) {
    const novo = [...itens];
    novo[i] = texto;
    onChange(novo);
  }
  function removerItem(i) {
    onChange(itens.filter((_, idx) => idx !== i));
  }
  return /* @__PURE__ */ jsxs7("div", { children: [
    /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: campo.label }),
    /* @__PURE__ */ jsxs7("div", { className: "space-y-1.5", children: [
      itens.map((item, i) => /* @__PURE__ */ jsxs7("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsx7(
          "input",
          {
            value: item,
            onChange: (e) => atualizarItem(i, e.target.value),
            placeholder: campo.placeholder,
            className: "flex-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
          }
        ),
        /* @__PURE__ */ jsx7("button", { onClick: () => removerItem(i), className: "p-1.5 rounded-lg hover:bg-red-50 text-red-500 shrink-0", children: /* @__PURE__ */ jsx7(Trash23, { size: 14 }) })
      ] }, i)),
      /* @__PURE__ */ jsxs7(
        "button",
        {
          type: "button",
          onClick: () => onChange([...itens, ""]),
          className: "flex items-center gap-1.5 text-xs font-medium text-violet-600 hover:text-violet-700",
          children: [
            /* @__PURE__ */ jsx7(Plus3, { size: 13 }),
            " Adicionar"
          ]
        }
      )
    ] })
  ] });
}
function CampoFaq({ campo, valor, onChange }) {
  const itens = listaOuPadrao(valor, campo);
  function atualizarItem(i, campoNome, texto) {
    const novo = [...itens];
    novo[i] = { ...novo[i] || {}, [campoNome]: texto };
    onChange(novo);
  }
  function removerItem(i) {
    onChange(itens.filter((_, idx) => idx !== i));
  }
  return /* @__PURE__ */ jsxs7("div", { children: [
    /* @__PURE__ */ jsx7("label", { className: "text-xs font-medium text-gray-500 mb-1 block", children: campo.label }),
    /* @__PURE__ */ jsxs7("div", { className: "space-y-3", children: [
      itens.map((item, i) => /* @__PURE__ */ jsxs7("div", { className: "rounded-lg border border-gray-200 p-2.5 space-y-1.5", children: [
        /* @__PURE__ */ jsxs7("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsx7(
            "input",
            {
              value: item?.pergunta || "",
              onChange: (e) => atualizarItem(i, "pergunta", e.target.value),
              placeholder: "Pergunta",
              className: "flex-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
            }
          ),
          /* @__PURE__ */ jsx7("button", { onClick: () => removerItem(i), className: "p-1.5 rounded-lg hover:bg-red-50 text-red-500 shrink-0", children: /* @__PURE__ */ jsx7(Trash23, { size: 14 }) })
        ] }),
        /* @__PURE__ */ jsx7(
          "textarea",
          {
            value: item?.resposta || "",
            onChange: (e) => atualizarItem(i, "resposta", e.target.value),
            placeholder: "Resposta",
            rows: 2,
            className: "w-full rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none"
          }
        )
      ] }, i)),
      /* @__PURE__ */ jsxs7(
        "button",
        {
          type: "button",
          onClick: () => onChange([...itens, { pergunta: "", resposta: "" }]),
          className: "flex items-center gap-1.5 text-xs font-medium text-violet-600 hover:text-violet-700",
          children: [
            /* @__PURE__ */ jsx7(Plus3, { size: 13 }),
            " Adicionar pergunta"
          ]
        }
      )
    ] })
  ] });
}

// js/landing-pages/src/LandingPageView.jsx
import { useEffect as useEffect9, useState as useState8 } from "react";
import { useParams as useParams2 } from "react-router-dom";

// js/landing-pages/src/rastreamento.js
var iniciado = false;
var cfgAtual = {};
function injetarScript(src) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}
function iniciarRastreamento(rastreamento) {
  const r = rastreamento || {};
  cfgAtual = r;
  if (iniciado || typeof window === "undefined") return;
  iniciado = true;
  if (r.ga4_id || r.ads_id) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() {
      window.dataLayer.push(arguments);
    };
    injetarScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(r.ga4_id || r.ads_id)}`);
    window.gtag("js", /* @__PURE__ */ new Date());
    if (r.ga4_id) window.gtag("config", r.ga4_id);
    if (r.ads_id) window.gtag("config", r.ads_id);
  }
  if (r.hotjar_id) {
    window.hj = window.hj || function hj() {
      (window.hj.q = window.hj.q || []).push(arguments);
    };
    window._hjSettings = { hjid: Number(r.hotjar_id), hjsv: 6 };
    injetarScript(`https://static.hotjar.com/c/hotjar-${encodeURIComponent(r.hotjar_id)}.js?sv=6`);
  }
  if (r.clarity_id) {
    window.clarity = window.clarity || function clarity() {
      (window.clarity.q = window.clarity.q || []).push(arguments);
    };
    injetarScript(`https://www.clarity.ms/tag/${encodeURIComponent(r.clarity_id)}`);
  }
}
function registrarEvento(nome, params = {}, rotuloAds) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: nome, ...params });
  if (!window.gtag) return;
  window.gtag("event", nome, params);
  const rotulo = cfgAtual[rotuloAds];
  if (rotulo && cfgAtual.ads_id) {
    window.gtag("event", "conversion", { send_to: `${cfgAtual.ads_id}/${rotulo}` });
  }
}
var PARAMS_ORIGEM = ["gclid", "gbraid", "wbraid", "fbclid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
var CHAVE_SESSAO = "lp_origem";
function daUrl() {
  const url = new URLSearchParams(window.location.search);
  const r = {};
  PARAMS_ORIGEM.forEach((p) => {
    const v = url.get(p);
    if (v) r[p] = v.slice(0, 255);
  });
  return r;
}
function guardarOrigem() {
  const r = daUrl();
  if (!Object.keys(r).length) return;
  try {
    sessionStorage.setItem(CHAVE_SESSAO, JSON.stringify(r));
  } catch {
  }
}
function origemDoVisitante() {
  let sessao = {};
  try {
    sessao = JSON.parse(sessionStorage.getItem(CHAVE_SESSAO) || "{}");
  } catch {
  }
  const r = daUrl();
  return Object.keys(r).length ? r : sessao;
}
function ehLinkWhatsApp(href2) {
  return /^(https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\/|whatsapp:)/i.test(href2 || "");
}

// js/landing-pages/src/codigoWhatsApp.js
var SIMBOLOS = ["\u200B", "\u200C", "\u200D", "\u2060"];
var MARCADOR = "\u2063";
function gerarCodigo() {
  const b = new Uint8Array(3);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
}
function invisivel(codigo) {
  const bits = parseInt(codigo, 16);
  let s = MARCADOR;
  for (let i = 11; i >= 0; i--) s += SIMBOLOS[bits >> 2 * i & 3];
  return s + MARCADOR;
}
function marcarLinkWhatsApp(url, codigo) {
  const m = url.match(/([?&]text=)([^&#]*)/);
  const texto = m ? decodeURIComponent(m[2].replace(/\+/g, " ")) : "";
  if (texto.includes(MARCADOR)) return { url, texto };
  const novo = texto ? texto.replace(/^(\s*\S+)/, `$1${invisivel(codigo)}`) : `Ol\xE1!${invisivel(codigo)}`;
  const enc = encodeURIComponent(novo);
  const marcada = m ? url.replace(m[0], m[1] + enc) : url.replace(/(#.*)?$/, (hash) => `${url.includes("?") ? "&" : "?"}text=${enc}${hash || ""}`);
  return { url: marcada, texto: texto || null };
}
function lerCookieGA() {
  const m = document.cookie.match(/(?:^|;\s*)_ga=GA\d\.\d\.([^;]+)/);
  return m ? m[1] : null;
}
function registrarCodigoWhatsApp(url, codigo, mensagem, origem) {
  const dados = {
    codigo,
    pagina_url: window.location.href,
    pagina_titulo: document.title,
    pagina_entrada: window.location.href,
    referrer: document.referrer || null,
    mensagem,
    ga_client_id: lerCookieGA(),
    mobile: /Mobi|Android|iPhone/i.test(navigator.userAgent),
    ...origem
  };
  const corpo = JSON.stringify(dados);
  try {
    if (navigator.sendBeacon && navigator.sendBeacon(url, corpo)) return;
  } catch {
  }
  try {
    fetch(url, { method: "POST", body: corpo, mode: "no-cors", keepalive: true }).catch(() => {
    });
  } catch {
  }
}

// js/landing-pages/src/LandingPageView.jsx
import { jsx as jsx8 } from "react/jsx-runtime";
function useFavicon(url) {
  useEffect9(() => {
    if (!url) return;
    const originais = [...document.querySelectorAll('link[rel~="icon"]')];
    originais.forEach((el) => el.remove());
    const link = document.createElement("link");
    link.rel = "icon";
    link.href = url;
    document.head.appendChild(link);
    return () => {
      link.remove();
      originais.forEach((el) => document.head.appendChild(el));
    };
  }, [url]);
}
function LandingPageView({ inicial = false }) {
  const { slug: slugDaRota } = useParams2();
  const [lp, setLp] = useState8(null);
  const [erro, setErro] = useState8(false);
  const [carregando2, setCarregando] = useState8(true);
  useEffect9(() => {
    guardarOrigem();
  }, []);
  useEffect9(() => {
    const busca = inicial ? buscarPaginaInicialPublica() : buscarLandingPagePublica(slugDaRota);
    busca.then((data) => {
      definirPaginaDasAvaliacoes(data.slug || slugDaRota);
      setLp(data);
      document.title = data.meta_titulo || data.nome || getConfig().tituloPadrao;
      if (data.meta_descricao) {
        let meta = document.querySelector('meta[name="description"]');
        if (!meta) {
          meta = document.createElement("meta");
          meta.name = "description";
          document.head.appendChild(meta);
        }
        meta.content = data.meta_descricao;
      }
      registrarVisualizacao(data.slug || slugDaRota);
      iniciarRastreamento(data.configuracoes?.rastreamento);
    }).catch(() => setErro(true)).finally(() => setCarregando(false));
  }, [inicial, slugDaRota]);
  const slug = lp?.slug || slugDaRota;
  useFavicon(lp?.configuracoes?.marca?.favicon_url);
  async function handleLead(payload) {
    await enviarLeadLandingPage(slug, { ...payload, ...origemDoVisitante() });
    registrarEvento("generate_lead", { landing_page: slug }, "ads_rotulo_lead");
  }
  function handleClique(e) {
    const a = e.target.closest?.("a[href]");
    const original = a?.getAttribute("data-lp-href") || a?.getAttribute("href");
    if (!a || !ehLinkWhatsApp(original)) return;
    registrarCliqueWhatsApp(slug);
    registrarEvento("whatsapp_clique", { landing_page: slug }, "ads_rotulo_whatsapp");
    const destino = getConfig().rastreioWhatsApp?.url;
    if (destino) {
      try {
        const codigo = gerarCodigo();
        const { url, texto } = marcarLinkWhatsApp(original, codigo);
        a.setAttribute("data-lp-href", original);
        a.setAttribute("href", url);
        registrarCodigoWhatsApp(destino, codigo, texto, origemDoVisitante());
      } catch {
      }
    }
  }
  if (carregando2) {
    return /* @__PURE__ */ jsx8("div", { className: "min-h-screen flex items-center justify-center text-sm text-gray-400", children: "Carregando..." });
  }
  if (erro || !lp) {
    return /* @__PURE__ */ jsx8("div", { className: "min-h-screen flex items-center justify-center text-center px-6", children: /* @__PURE__ */ jsx8("p", { className: "text-sm text-gray-500", children: "Essa p\xE1gina n\xE3o est\xE1 mais dispon\xEDvel." }) });
  }
  const template = LANDING_PAGE_TEMPLATES[lp.template];
  if (!template) {
    return /* @__PURE__ */ jsx8("div", { className: "min-h-screen flex items-center justify-center text-center px-6", children: /* @__PURE__ */ jsx8("p", { className: "text-sm text-gray-500", children: "Essa p\xE1gina n\xE3o est\xE1 mais dispon\xEDvel." }) });
  }
  return /* @__PURE__ */ jsx8("div", { className: "min-h-screen bg-white", onClickCapture: handleClique, children: /* @__PURE__ */ jsx8(
    MolduraLandingPage,
    {
      configuracoes: lp.configuracoes,
      secaoContato: secaoContatoDaPagina(lp.template, lp.conteudo),
      coresPagina: coresDaPagina(lp.template, lp.conteudo),
      mensagemPagina: lp.conteudo?.whatsapp_mensagem,
      ctaTextoPagina: lp.conteudo?.menu_cta_texto,
      children: /* @__PURE__ */ jsx8(template.Render, { conteudo: lp.conteudo || {}, onLead: handleLead })
    }
  ) });
}
export {
  LANDING_PAGE_TEMPLATES,
  LandingPageEditor,
  LandingPageView,
  LandingPagesLista,
  MolduraLandingPage,
  TEMPLATE_LIST,
  TemplateCardPreview,
  configurarLandingPages,
  api_exports as landingPagesApi,
  urlPublica,
  useUrlPublica
};
