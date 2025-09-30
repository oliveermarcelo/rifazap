import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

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
      <div className="grid gap-6 mt-4">
        <Card>
          <CardHeader>
            <CardTitle>Bem-vindo ao RifaZap!</CardTitle>
            <CardDescription>
              Aqui está um resumo rápido de suas atividades.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Use o menu à esquerda para navegar entre as seções. Você pode
              gerenciar seus contatos, criar novas campanhas de mensagens e ver o
              histórico de envios.
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
