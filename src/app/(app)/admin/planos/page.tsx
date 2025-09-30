
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const plans = [
    { name: 'Starter', messageQuota: 1000, price: 49.90, features: ['Agendamento', 'Envios em Massa'], createdAt: '2024-07-20' },
    { name: 'Pro', messageQuota: 5000, price: 99.90, features: ['Agendamento', 'Envios em Massa', 'API Access'], createdAt: '2024-07-19' },
    { name: 'Premium', messageQuota: 10000, price: 199.90, features: ['Agendamento', 'Envios em Massa', 'API Access', 'Suporte Prioritário'], createdAt: '2024-07-18' },
];

export default function PlanosPage() {
  return (
    <>
      <header className='flex items-center justify-between'>
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">
                Planos e Limites
            </h1>
            <p className="text-muted-foreground mt-1">
                Defina e edite as configurações de cada plano do sistema.
            </p>
        </div>
        <Button>
          <PlusCircle />
          Novo Plano
        </Button>
      </header>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Planos Disponíveis</CardTitle>
          <CardDescription>
            Gerencie os planos que seus usuários podem assinar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Cota de Mensagens</TableHead>
                <TableHead>Preço</TableHead>
                <TableHead>Recursos</TableHead>
                <TableHead>Criado em</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {plans.map((plan, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{plan.name}</TableCell>
                  <TableCell>{plan.messageQuota}</TableCell>
                  <TableCell>R$ {plan.price.toFixed(2)}</TableCell>
                  <TableCell className='space-x-1'>
                    {plan.features.map(feature => <Badge key={feature} variant="outline">{feature}</Badge>)}
                  </TableCell>
                  <TableCell>{plan.createdAt}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>Editar</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Excluir</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
