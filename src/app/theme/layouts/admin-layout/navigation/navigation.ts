export interface NavigationItem {
  id: string;
  title: string;
  type: 'item' | 'collapse' | 'group';
  translate?: string;
  icon?: string;
  hidden?: boolean;
  url?: string;
  classes?: string;
  groupClasses?: string;
  exactMatch?: boolean;
  external?: boolean;
  target?: boolean;
  breadcrumbs?: boolean;
  children?: NavigationItem[];
  link?: string;
  description?: string;
  path?: string;
}

export const NavigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    title: 'Visor de Transacciones',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      {
        id: 'default',
        title: 'Visor de Transacciones',
        type: 'item',
        classes: 'nav-item',
        url: '/dashboard',
        icon: 'credit-card',
        breadcrumbs: false
      }
    ]
  },
  {
    id: 'authentication',
    title: 'Autenticación',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      {
        id: 'login',
        title: 'Iniciar sesión',
        type: 'item',
        classes: 'nav-item',
        url: '/auth/login',
        icon: 'login',
        breadcrumbs: false
      },
      {
        id: 'register',
        title: 'Registrar',
        type: 'item',
        classes: 'nav-item',
        url: '/auth/register',
        icon: 'profile',
        breadcrumbs: false
      }
    ]
  }
];
