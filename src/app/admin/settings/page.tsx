"use client";

import { useState } from "react";
import { Settings, Save, Globe, Mail, Percent, Shield, Database } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: "ConnectHub",
    siteUrl: "https://connecthub.com.br",
    supportEmail: "suporte@connecthub.com.br",
    platformFee: "10",
    minWithdrawal: "100",
    maxProposalCredits: "50",
    maintenanceMode: false,
    registrationOpen: true,
    emailVerification: true,
  });

  const handleChange = (key: string, value: string | boolean) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div><h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Configurações</h1><p className="text-surface-500 mt-1">Configurações gerais da plataforma</p></div>

      <Card padding="lg">
        <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100 flex items-center gap-2 mb-4"><Globe className="w-5 h-5" /> Geral</h2>
        <div className="space-y-4">
          <Input label="Nome do site" value={settings.siteName} onChange={(e) => handleChange("siteName", e.target.value)} />
          <Input label="URL do site" value={settings.siteUrl} onChange={(e) => handleChange("siteUrl", e.target.value)} />
          <Input label="Email de suporte" value={settings.supportEmail} onChange={(e) => handleChange("supportEmail", e.target.value)} />
        </div>
      </Card>

      <Card padding="lg">
        <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100 flex items-center gap-2 mb-4"><Percent className="w-5 h-5" /> Financeiro</h2>
        <div className="space-y-4">
          <Input label="Taxa da plataforma (%)" type="number" value={settings.platformFee} onChange={(e) => handleChange("platformFee", e.target.value)} />
          <Input label="Saque mínimo (R$)" type="number" value={settings.minWithdrawal} onChange={(e) => handleChange("minWithdrawal", e.target.value)} />
          <Input label="Máximo de créditos de proposta" type="number" value={settings.maxProposalCredits} onChange={(e) => handleChange("maxProposalCredits", e.target.value)} />
        </div>
      </Card>

      <Card padding="lg">
        <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100 flex items-center gap-2 mb-4"><Shield className="w-5 h-5" /> Segurança</h2>
        <div className="space-y-4">
          {[
            { key: "maintenanceMode", label: "Modo manutenção", desc: "Bloqueia acesso não-administrativo ao site" },
            { key: "registrationOpen", label: "Registros abertos", desc: "Permite novos cadastros na plataforma" },
            { key: "emailVerification", label: "Verificação de email", desc: "Exige verificação de email para novos usuários" },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between py-3 border-b border-surface-100 dark:border-surface-800 last:border-0">
              <div>
                <div className="font-medium text-surface-900 dark:text-surface-100 text-sm">{item.label}</div>
                <div className="text-xs text-surface-500 mt-0.5">{item.desc}</div>
              </div>
              <button
                onClick={() => handleChange(item.key, !settings[item.key as keyof typeof settings])}
                className={`relative w-11 h-6 rounded-full transition-colors ${settings[item.key as keyof typeof settings] ? "bg-brand-600" : "bg-surface-300 dark:bg-surface-600"}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${settings[item.key as keyof typeof settings] ? "translate-x-5" : ""}`} />
              </button>
            </div>
          ))}
        </div>
      </Card>

      <Card padding="lg">
        <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100 flex items-center gap-2 mb-4"><Database className="w-5 h-5" /> Sistema</h2>
        <div className="space-y-3 text-sm text-surface-600 dark:text-surface-400">
          <div className="flex justify-between py-2 border-b border-surface-100 dark:border-surface-800"><span>Versão</span><span className="font-medium text-surface-900 dark:text-surface-100">1.0.0</span></div>
          <div className="flex justify-between py-2 border-b border-surface-100 dark:border-surface-800"><span>Banco de dados</span><span className="font-medium text-surface-900 dark:text-surface-100">SQLite</span></div>
          <div className="flex justify-between py-2 border-b border-surface-100 dark:border-surface-800"><span>Uptime</span><span className="font-medium text-emerald-600">99.9%</span></div>
          <div className="flex justify-between py-2"><span>Último backup</span><span className="font-medium text-surface-900 dark:text-surface-100">Hoje, 03:00</span></div>
        </div>
      </Card>

      <div className="flex justify-end">
        <Button icon={<Save className="w-4 h-4" />}>Salvar configurações</Button>
      </div>
    </div>
  );
}
