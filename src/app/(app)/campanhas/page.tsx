
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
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
import { Progress } from '@/components/ui/progress';

const campaigns = [
  {
    title: 'Rifa iPhone 15 – Atualização',
    progressPercent: 75,
    status: 'enviando',
    scheduledAt: '2024-07-28 10:00',
    createdAt: '2024-07-25 15:30',
  },
  {
    title: 'Sorteio Especial de Aniversário',
    progressPercent: 100,
    status: 'concluída',
    scheduledAt: '2024-07-20 18:00',
    createdAt: '2024-07-18 11:00',
  },
  {
    title: 'Campanha de Última Chance',
    progressPercent: 0,
    status: 'agendada',
    scheduledAt: '2024-08-01 09:00',
    createdAt: '2024-07-26 09:45',
  },
  {
    title: 'Agradecimento aos Participantes',
    progressPercent: 0,
    status: 'rascunho',
    scheduledAt: '-',
    createdAt: '2024-07-26 14:00',
  },
];

const statusVariant: { [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' } = {
    'enviando': 'secondary',
    'concluída': 'default',
    'agendada': 'outline',
    'rascunho': 'destructive'
}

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
            <CardDescription>
              Gerencie e acompanhe o progresso de suas campanhas.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40%]">Título</TableHead>
                  <TableHead>Progresso</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Agendamento</TableHead>
                  <TableHead>Criado em</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaigns.map((campaign, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      {campaign.title}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={campaign.progressPercent} className="w-[60%]" />
                        <span className="text-xs text-muted-foreground">{campaign.progressPercent}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[campaign.status] || 'default'} className="capitalize">{campaign.status}</Badge>
                    </TableCell>
                    <TableCell>{campaign.scheduledAt}</TableCell>
                    <TableCell>{campaign.createdAt}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>Editar</DropdownMenuItem>
                          <DropdownMenuItem>Duplicar</DropdownMenuItem>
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
      </div>
    </>
  );
}
