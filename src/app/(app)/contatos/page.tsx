
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function ContatosPage() {
  return (
    <>
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Contatos
          </h1>
          <p className="text-muted-foreground mt-1">
            Gerencie sua lista de contatos para as campanhas.
          </p>
        </div>
        <Button>
          <PlusCircle />
          Adicionar Contato
        </Button>
      </header>
      <div className="grid gap-6 mt-4">
        <Card>
          <CardHeader>
            <CardTitle>Lista de Contatos</CardTitle>
            <CardDescription>
              Ainda não há contatos cadastrados.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
                <p className="text-sm text-muted-foreground">
                    Clique em "Adicionar Contato" para começar a construir sua lista.
                </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
