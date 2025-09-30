import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function CampanhasPage() {
  return (
    <>
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Campanhas
          </h1>
          <p className="text-muted-foreground mt-1">
            Crie e gerencie suas campanhas de mensagens.
          </p>
        </div>
        <Button>
          <PlusCircle />
          Nova Campanha
        </Button>
      </header>
      <div className="grid gap-6 mt-4">
        <Card>
          <CardHeader>
            <CardTitle>Suas Campanhas</CardTitle>
            <CardDescription>Nenhuma campanha criada ainda.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
                <p className="text-sm text-muted-foreground">
                    Clique em "Nova Campanha" para enviar mensagens para seus contatos.
                </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
