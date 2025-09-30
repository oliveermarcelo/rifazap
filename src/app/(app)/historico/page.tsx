import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function HistoricoPage() {
  return (
    <>
      <header>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Histórico de Envios
        </h1>
        <p className="text-muted-foreground mt-1">
          Acompanhe o status de todas as mensagens enviadas.
        </p>
      </header>
      <div className="grid gap-6 mt-4">
        <Card>
          <CardHeader>
            <CardTitle>Mensagens Enviadas</CardTitle>
            <CardDescription>
              Nenhuma mensagem foi enviada ainda.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
                <p className="text-sm text-muted-foreground">
                    Quando você enviar mensagens em uma campanha, o histórico aparecerá aqui.
                </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
