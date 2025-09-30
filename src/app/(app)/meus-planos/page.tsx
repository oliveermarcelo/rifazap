
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle } from 'lucide-react';

const currentUser = {
    plan: 'Pro',
    messageQuota: 5000,
    messagesSent: 1250,
    planStartDate: '2024-07-01',
    planRenewalDate: '2024-08-01',
    features: ['Agendamento', 'Envios em Massa', 'API Access', 'Suporte Prioritário'],
    status: 'ativo',
};

const availablePlans = [
    { name: 'Starter', price: 49.90, messageQuota: 1000, features: ['Agendamento', 'Envios em Massa'] },
    { name: 'Pro', price: 99.90, messageQuota: 5000, features: ['Agendamento', 'Envios em Massa', 'API Access'] },
    { name: 'Premium', price: 199.90, messageQuota: 10000, features: ['Agendamento', 'Envios em Massa', 'API Access', 'Suporte Prioritário'] },
];

export default function MeusPlanosPage() {
    const usagePercentage = (currentUser.messagesSent / currentUser.messageQuota) * 100;

    return (
        <>
            <header>
                <h1 className="text-3xl font-bold tracking-tight font-headline">
                    Meus Planos
                </h1>
                <p className="text-muted-foreground mt-1">
                    Gerencie sua assinatura, cotas e recursos.
                </p>
            </header>

            <div className="grid gap-6 mt-4 lg:grid-cols-3">
                {/* Current Plan Summary */}
                <div className="lg:col-span-3">
                    <Card>
                        <CardHeader>
                            <div className='flex justify-between items-start'>
                                <div>
                                    <CardTitle>Resumo do seu Plano Atual</CardTitle>
                                    <CardDescription>Visão geral da sua assinatura.</CardDescription>
                                </div>
                                <Badge variant={currentUser.status === 'ativo' ? 'default' : 'destructive'} className="capitalize bg-green-500 text-white">
                                    {currentUser.status}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-lg font-bold text-primary">{currentUser.plan}</span>
                                    <span className="text-sm text-muted-foreground">
                                        Renova em: {new Date(currentUser.planRenewalDate).toLocaleDateString('pt-BR')}
                                    </span>
                                </div>
                                <Progress value={usagePercentage} />
                                <div className="flex justify-between items-center mt-2">
                                    <p className="text-sm text-muted-foreground">
                                        {currentUser.messagesSent} / {currentUser.messageQuota} mensagens enviadas
                                    </p>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2">Recursos Incluídos:</h4>
                                <div className="flex flex-wrap gap-2">
                                    {currentUser.features.map(feature => (
                                        <Badge key={feature} variant="outline">{feature}</Badge>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Available Plans */}
                {availablePlans.map((plan) => (
                    <Card key={plan.name} className={currentUser.plan === plan.name ? 'border-primary' : ''}>
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <CardTitle className='text-primary'>{plan.name}</CardTitle>
                                {currentUser.plan === plan.name && (
                                    <Badge variant="secondary">Seu plano atual</Badge>
                                )}
                            </div>
                            <p className="text-3xl font-bold">
                                R$ {plan.price.toFixed(2)}<span className="text-sm font-normal text-muted-foreground">/mês</span>
                            </p>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p>{plan.messageQuota.toLocaleString('pt-BR')} mensagens/mês</p>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                {plan.features.map(feature => (
                                    <li key={feature} className="flex items-center gap-2">
                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                        <span>{feature}</span>
                                    </li>

                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" disabled={currentUser.plan === plan.name}>
                                {currentUser.plan === plan.name ? 'Plano Atual' : 'Fazer Upgrade'}
                            </Button>
                        </CardFooter>
                    </Card>
                ))}

                 {/* Tips Section */}
                <div className="lg:col-span-3">
                    <Card className="bg-accent border-dashed">
                        <CardHeader>
                            <CardTitle className="text-base">Dicas</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-accent-foreground">
                                Ao fazer upgrade, seu limite de mensagens e recursos será atualizado automaticamente. A cobrança é recorrente mensal via Stripe, e você poderá gerenciar sua assinatura a qualquer momento.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
