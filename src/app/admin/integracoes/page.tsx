"use client";

import { useState } from "react";
import { ArrowLeft, Calendar, Server, FileText, Truck, CreditCard, Check, ArrowRight, Code, Zap, RefreshCw, Database, X, ExternalLink } from "lucide-react";
import Link from "next/link";

interface Integration {
  icon: React.ElementType;
  title: string;
  description: string;
  status: "available" | "soon";
  details: string;
}

const INTEGRATIONS: Integration[] = [
  {
    icon: Server,
    title: "POS / Sistema de Gestão",
    description: "Sincronize pedidos programados com seu sistema de gestão atual",
    status: "available",
    details: "Conecte seu POS ou ERP para receber pedidos automaticamente. Compatível com os principais sistemas do mercado.",
  },
  {
    icon: FileText,
    title: "Cardápio Digital",
    description: "Mantenha preços e disponibilidade atualizados automaticamente",
    status: "available",
    details: "Sincronize seu cardápio, preços e disponibilidade em tempo real. Alterações no sistema de gestão refletem na plataforma.",
  },
  {
    icon: Truck,
    title: "Delivery / Logística",
    description: "Envie pedidos programados para seu parceiro de entrega",
    status: "soon",
    details: "Integração com parceiros logísticos para roteirizar e entregar pedidos programados automaticamente.",
  },
  {
    icon: CreditCard,
    title: "Pagamentos",
    description: "Receba pagamentos antecipados diretamente na sua conta",
    status: "soon",
    details: "Receba pagamentos antecipados diretamente, com conciliação automática e repasse configurável.",
  },
];

const API_ENDPOINTS = [
  { method: "GET", path: "/api/v1/orders", description: "Lista pedidos programados" },
  { method: "POST", path: "/api/v1/orders/{id}/accept", description: "Aceita um pedido" },
  { method: "PUT", path: "/api/v1/orders/{id}/status", description: "Atualiza status do pedido" },
  { method: "GET", path: "/api/v1/menu", description: "Retorna cardápio atual" },
  { method: "PUT", path: "/api/v1/menu/sync", description: "Sincroniza cardápio" },
  { method: "PUT", path: "/api/v1/menu/{id}/availability", description: "Atualiza disponibilidade" },
  { method: "GET", path: "/api/v1/units", description: "Lista unidades" },
  { method: "POST", path: "/api/v1/webhooks", description: "Configura webhook de eventos" },
];

const METHOD_COLORS: Record<string, string> = {
  GET: "bg-blue-100 text-blue-700",
  POST: "bg-green-100 text-green-700",
  PUT: "bg-amber-100 text-amber-700",
  DELETE: "bg-red-100 text-red-700",
};

export default function IntegracoesPage() {
  const [openModal, setOpenModal] = useState<Integration | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-gray-400 hover:text-gray-600">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-lg">Prato Certo</span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">Painel do Restaurante</p>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6">
          <nav className="flex gap-6 text-sm">
            {[
              { label: "Dashboard", href: "/admin/dashboard", active: false },
              { label: "Pedidos", href: "/admin/pedidos", active: false },
              { label: "Configurações", href: "/admin/configuracoes", active: false },
              { label: "Integrações", href: "/admin/integracoes", active: true },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`py-3 border-b-2 font-medium transition-colors ${
                  item.active
                    ? "border-primary-600 text-primary-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Intro */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Integrações</h1>
          <p className="text-sm text-gray-500 mt-1 max-w-2xl">
            A Prato Certo se conecta aos sistemas que você já utiliza. Não é necessário substituir seu POS,
            sistema de gestão ou parceiro de delivery. Os pedidos programados são sincronizados automaticamente.
          </p>
        </div>

        {/* Integration cards */}
        <section className="mb-10">
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Integrações disponíveis</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {INTEGRATIONS.map((integration) => {
              const Icon = integration.icon;
              return (
                <div
                  key={integration.title}
                  className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-gray-900">{integration.title}</h3>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            integration.status === "available"
                              ? "bg-green-50 text-green-700"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {integration.status === "available" ? "Disponível" : "Em breve"}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mb-4">{integration.description}</p>
                      <button
                        onClick={() => setOpenModal(integration)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                          integration.status === "available"
                            ? "bg-primary-600 text-white hover:bg-primary-700"
                            : "bg-gray-100 text-gray-400 cursor-not-allowed"
                        }`}
                        disabled={integration.status === "soon"}
                      >
                        {integration.status === "available" ? "Configurar" : "Aguarde"}
                        {integration.status === "available" && <ArrowRight className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* How it works */}
        <section className="mb-10">
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Como funciona</h2>
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  icon: Zap,
                  step: "1",
                  title: "Conexão",
                  desc: "Configure a integração com seu sistema em poucos minutos usando nossas credenciais de API",
                },
                {
                  icon: RefreshCw,
                  step: "2",
                  title: "Sincronização",
                  desc: "Cardápio, preços e disponibilidade são sincronizados automaticamente em tempo real",
                },
                {
                  icon: Database,
                  step: "3",
                  title: "Pedidos",
                  desc: "Pedidos programados chegam no seu sistema com antecedência para planejamento",
                },
                {
                  icon: Check,
                  step: "4",
                  title: "Atualização",
                  desc: "Status de preparo e entrega são atualizados automaticamente na plataforma",
                },
              ].map((s) => (
                <div key={s.step} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mx-auto mb-3">
                    <s.icon className="w-6 h-6" />
                  </div>
                  <div className="w-6 h-6 rounded-full bg-primary-600 text-white text-xs font-bold flex items-center justify-center mx-auto mb-2">
                    {s.step}
                  </div>
                  <h3 className="font-bold text-sm text-gray-900 mb-1">{s.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* API Endpoints */}
        <section>
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">API Endpoints</h2>
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
              <Code className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">REST API v1</span>
              <span className="text-[10px] bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full font-medium ml-2">
                Demonstrativo
              </span>
            </div>
            <div className="divide-y divide-gray-50">
              {API_ENDPOINTS.map((endpoint) => (
                <div key={endpoint.path} className="px-6 py-3 flex items-center gap-4 hover:bg-gray-50/50 transition-colors">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded w-12 text-center ${
                      METHOD_COLORS[endpoint.method] || ""
                    }`}
                  >
                    {endpoint.method}
                  </span>
                  <code className="text-sm font-mono text-gray-700 flex-1">{endpoint.path}</code>
                  <span className="text-xs text-gray-400">{endpoint.description}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-gray-400 text-center mt-4">
            Endpoints demonstrativos. A API real será disponibilizada para parceiros integrados.
          </p>
        </section>
      </div>

      {/* Modal */}
      {openModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-gray-900">{openModal.title}</h3>
              <button onClick={() => setOpenModal(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-primary-50 rounded-xl p-4 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-primary-600" />
                <span className="text-sm font-medium text-primary-700">Integração demonstrativa</span>
              </div>
              <p className="text-sm text-primary-600">{openModal.details}</p>
            </div>
            <p className="text-xs text-gray-500 mb-4">
              Esta é uma demonstração de como a integração funcionará.
              Em produção, você receberá credenciais de acesso e documentação completa da API.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Check className="w-4 h-4 text-primary-600" />
                <span>Sem necessidade de trocar seu sistema atual</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Check className="w-4 h-4 text-primary-600" />
                <span>Suporte técnico dedicado</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Check className="w-4 h-4 text-primary-600" />
                <span>Documentação completa da API</span>
              </div>
            </div>
            <button
              onClick={() => setOpenModal(null)}
              className="w-full mt-6 bg-primary-600 text-white rounded-xl py-3 text-sm font-semibold hover:bg-primary-700 transition-colors"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
