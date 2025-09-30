
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Users, Megaphone, Send, ArrowRight } from 'lucide-react';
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
import Link from 'next/link';

const metricCards = [
  {
    title: 'Usuários Totais',
    value: '150',
    icon: <Users className="h-6 w-6 text-primary" />,
  },
  {
    title: 'Campanhas Criadas',
    value: '540',
    icon: <Megaphone className="h-6 w-6 text-primary" />,
  },
  {
    title: 'Mensagens Enviadas',
    value: '1.2M',
    icon: <Send className="h-6 w-6 text-primary" />,
  },
];

const users = [
    { name: 'Alice', email: 'alice@example.com', plan: 'pro', messageQuota: 5000, createdAt: '2024-07-20', role: 'user' },
    { name: 'Bob', email: 'bob@example.com', plan: 'starter', messageQuota: 1000, createdAt: '2024-07-19', role: 'user' },
    { name: 'Carlos', email: 'carlos@admin.com', plan: 'premium', messageQuota: 10000, createdAt: '2024-07-18', role: 'admin' },
    { name: 'Diana', email: 'diana@example.com', plan: 'starter', messageQuota: 1000, createdAt: '2024-07-17', role: 'user' },
    { name: 'Eduardo', email: 'eduardo@example.com', plan: 'pro', messageQuota: 5000, createdAt: '2024-07-16', role: 'user' },
];

export default function AdminPage() {
  return (
    <>
      <header className='flex items-center justify-between'>
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">
            Painel do Administrador
            </h1>
            <p className="text-muted-foreground mt-1">
            Gerenciamento global de usuários e estatísticas do sistema.
            </p>
        </div>
        <Button asChild>
            <Link href="/admin/planos">
                Gerenciar Planos
                <ArrowRight />
            </Link>
        </Button>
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
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Usuários Cadastrados</CardTitle>
          <CardDescription>
            Gerencie todos os usuários do sistema.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>E-mail</TableHead>
                <TableHead>Plano</TableHead>
                <TableHead>Cota de Mensagens</TableHead>
                <TableHead>Criado em</TableHead>
                <TableHead>Papel</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Badge variant={user.plan === 'admin' ? 'default' : 'secondary'} className="capitalize">{user.plan}</Badge>
                  </TableCell>
                  <TableCell>{user.messageQuota}</TableCell>
                  <TableCell>{user.createdAt}</TableCell>
                  <TableCell>
                    <Badge variant={user.role === 'admin' ? 'destructive' : 'outline'} className="capitalize">{user.role}</Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>Editar</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Suspender</DropdownMenuItem>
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
