
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Megaphone,
  History,
  UserCircle,
  ShieldCheck,
  CreditCard,
} from 'lucide-react';

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { Separator } from '@/components/ui/separator';
import { useSidebar } from '@/components/ui/sidebar';

// Simulating a logged-in user with an admin role
const loggedUser = {
  role: 'admin',
};

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/contatos', icon: Users, label: 'Contatos' },
  { href: '/campanhas', icon: Megaphone, label: 'Campanhas' },
  { href: '/historico', icon: History, label: 'Histórico' },
];

const adminNavItems = [
    { href: '/admin', icon: ShieldCheck, label: 'Admin' },
]

export function NavMenu() {
  const pathname = usePathname();
  const { state } = useSidebar();

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <SidebarHeader className="p-4">
        <Logo iconOnly={state === 'collapsed'} />
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={isActive(item.href)}
                tooltip={{ children: item.label, side: 'right' }}
              >
                <Link href={item.href}>
                  <item.icon className="shrink-0" />
                  <span className='truncate'>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        {loggedUser.role === 'admin' && (
            <>
                <Separator className="my-1" />
                <SidebarMenu>
                {adminNavItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                        asChild
                        isActive={isActive(item.href)}
                        tooltip={{ children: item.label, side: 'right' }}
                    >
                        <Link href={item.href}>
                        <item.icon className="shrink-0" />
                        <span className='truncate'>{item.label}</span>
                        </Link>
                    </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
                </SidebarMenu>
            </>
        )}


      </SidebarContent>
      <SidebarFooter className="p-2">
        <Separator className="my-1" />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/perfil')}
              tooltip={{ children: 'Perfil', side: 'right' }}
            >
              <Link href="/perfil">
                <UserCircle className="shrink-0" />
                <span className='truncate'>Perfil</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/meus-planos')}
              tooltip={{ children: 'Meus Planos', side: 'right' }}
            >
              <Link href="/meus-planos">
                <CreditCard className="shrink-0" />
                <span className='truncate'>Meus Planos</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
