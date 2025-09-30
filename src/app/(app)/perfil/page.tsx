import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function PerfilPage() {
  return (
    <>
      <header>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Perfil
        </h1>
        <p className="text-muted-foreground mt-1">
          Gerencie as informações da sua conta.
        </p>
      </header>
      <div className="grid gap-6 mt-4">
        <Card>
          <CardHeader>
            <CardTitle>Informações Pessoais</CardTitle>
            <CardDescription>
              Atualize seu nome e e-mail.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome</Label>
                <Input id="name" defaultValue="Usuário RifaZap" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="usuario@rifazap.com" />
              </div>
              <Button>Salvar Alterações</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
