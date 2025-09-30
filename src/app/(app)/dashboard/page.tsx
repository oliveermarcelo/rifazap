import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Megaphone, Send, ArrowRight } from 'lucide-react';

const metricCards = [
  {
    title: 'Total de Contatos',
    value: '1.250',
    description: 'Contatos cadastrados',
    icon: <Users className="h-6 w-6 text-primary" />,
  },
  {
    title: 'Campanhas Criadas',
    value: '32',
    description: 'Campanhas criadas',
    icon: <Megaphone className="h-6 w-6 text-primary" />,
  },
  {
    title: 'Mensagens Enviadas',
    value: '28.980',
    description: 'Mensagens enviadas',
    icon: <Send className="h-6 w-6 text-primary" />,
  },
];

const quickActions = [
  { href: '/contatos', label: 'Gerenciar Contatos' },
  { href: '/campanhas', label: 'Criar Nova Campanha' },
  { href: '/historico', label: 'Ver Histórico' },
];

export default function DashboardPage() {
  return (
    <>
      <header>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Visão geral da sua conta e atividades recentes.
        </p>
      </header>

      <div className="grid gap-6 mt-4 md:grid-cols-3">
        {metricCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-primary">
                {card.title}
              </CardTitle>
              {card.icon}
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground pt-1">
                {card.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Ações Rápidas</CardTitle>
          <CardDescription>
            Acesse rapidamente as principais seções do sistema.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-4">
          {quickActions.map((action) => (
            <Button asChild key={action.href} className="w-full sm:w-auto">
              <Link href={action.href}>
                {action.label}
                <ArrowRight />
              </Link>
            </Button>
          ))}
        </CardContent>
      </Card>
    </>
  );
}
