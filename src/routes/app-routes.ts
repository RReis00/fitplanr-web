import type { LucideIcon } from "lucide-react";
import {
  ClipboardList,
  Dumbbell,
  Layers3,
  LayoutDashboard,
  Users,
} from "lucide-react";
import { matchPath } from "react-router-dom";

export type NavigationItem = {
  href: string;
  icon: LucideIcon;
  label: string;
  match: string[];
  description: string;
};

export const navigationItems: NavigationItem[] = [
  {
    href: "/dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
    match: ["/dashboard"],
    description: "Resumo operacional do teu negócio.",
  },
  {
    href: "/clients",
    icon: Users,
    label: "Clientes",
    match: ["/clients", "/clients/:id"],
    description: "Gestão de clientes, progresso e histórico.",
  },
  {
    href: "/exercises",
    icon: Dumbbell,
    label: "Exercícios",
    match: ["/exercises"],
    description: "Biblioteca central de exercícios.",
  },
  {
    href: "/templates",
    icon: Layers3,
    label: "Templates",
    match: ["/templates", "/templates/new", "/templates/:id"],
    description: "Modelos reutilizáveis para acelerar planeamento.",
  },
  {
    href: "/plans",
    icon: ClipboardList,
    label: "Planos",
    match: ["/plans"],
    description: "Planos atribuídos e links partilhados.",
  },
];

type RouteMeta = {
  title: string;
  description: string;
};

const routeMeta: Array<{ pattern: string; meta: RouteMeta }> = [
  {
    pattern: "/dashboard",
    meta: {
      title: "Dashboard",
      description: "Visão rápida do negócio, clientes ativos e próximos passos.",
    },
  },
  {
    pattern: "/clients",
    meta: {
      title: "Clientes",
      description: "Centraliza onboarding, acompanhamento e evolução individual.",
    },
  },
  {
    pattern: "/clients/:id",
    meta: {
      title: "Detalhe do cliente",
      description: "Espaço para progresso, métricas, notas e plano atual.",
    },
  },
  {
    pattern: "/exercises",
    meta: {
      title: "Exercícios",
      description: "Biblioteca organizada para montar treinos com mais rapidez.",
    },
  },
  {
    pattern: "/templates",
    meta: {
      title: "Templates",
      description: "Guarda estruturas reutilizáveis para o teu fluxo de trabalho.",
    },
  },
  {
    pattern: "/templates/new",
    meta: {
      title: "Novo template",
      description: "Começa um modelo de treino com uma estrutura limpa e escalável.",
    },
  },
  {
    pattern: "/templates/:id",
    meta: {
      title: "Detalhe do template",
      description: "Edita blocos, exercícios e organização do template.",
    },
  },
  {
    pattern: "/plans",
    meta: {
      title: "Planos",
      description: "Controla atribuições, estado de entrega e links privados.",
    },
  },
  {
    pattern: "/share/:token",
    meta: {
      title: "Plano partilhado",
      description: "Experiência pública para consultar um plano privado.",
    },
  },
  {
    pattern: "/login",
    meta: {
      title: "Login",
      description: "Autentica-te para entrar no workspace do FitPlanr.",
    },
  },
  {
    pattern: "/register",
    meta: {
      title: "Registo",
      description: "Cria uma conta para começar a configurar a plataforma.",
    },
  },
];

export function getRouteMeta(pathname: string): RouteMeta {
  const match = routeMeta.find(({ pattern }) =>
    matchPath({ path: pattern, end: true }, pathname),
  );

  return (
    match?.meta || {
      title: "FitPlanr",
      description: "Base do frontend preparada para a próxima fase do produto.",
    }
  );
}
