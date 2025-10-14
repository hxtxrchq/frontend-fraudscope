// angular import
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

// project import
import tableData from 'src/fake-data/default-data.json';

// icons
import { IconService } from '@ant-design/icons-angular';
import { FallOutline, GiftOutline, MessageOutline, RiseOutline, SettingOutline } from '@ant-design/icons-angular/icons';
import { CardComponent } from 'src/app/theme/shared/components/card/card.component';

// Transaction model used by the Transactions table template
interface Transaction {
  id: string;
  name: string;
  status: string;
  status_type: string;
  // quantity removed; replaced by reasonCode/reasonText for fraud analysis
  reasonCode?: string;
  reasonText?: string;
  amount: number;
  isFraud?: boolean;
  riskScore?: number;
}

@Component({
  selector: 'app-default',
  imports: [
    CommonModule,
    CardComponent,
  ],
  templateUrl: './default.component.html',
  styleUrls: ['./default.component.scss']
})
export class DefaultComponent {
  private iconService = inject(IconService);

  // constructor
  constructor() {
    this.iconService.addIcon(...[RiseOutline, FallOutline, SettingOutline, GiftOutline, MessageOutline]);
  }

  recentOrder = tableData;

  // Transactions array used by the Transactions viewer template
  transactions: Transaction[] = [
    { id: 'TX-1001', name: 'Acme Corp.', status: 'Completed', status_type: 'success', reasonCode: 'RC01', reasonText: 'Cliente verificado', amount: 1430.0, isFraud: false, riskScore: 0.12 },
    { id: 'TX-1002', name: 'Jane Doe', status: 'Pending', status_type: 'warning', reasonCode: 'RC02', reasonText: 'Ubicación inusual', amount: 299.99, isFraud: false, riskScore: 0.34 },
    { id: 'TX-1003', name: 'Widgets Inc.', status: 'Cancelled', status_type: 'danger', reasonCode: 'RC05', reasonText: 'Chargeback previo', amount: 682.5, isFraud: true, riskScore: 0.92 },
    { id: 'TX-1004', name: 'John Smith', status: 'Processing', status_type: 'primary', reasonCode: 'RC03', reasonText: 'Velocidad de compra alta', amount: 75.0, isFraud: false, riskScore: 0.05 },
    { id: 'TX-1005', name: 'E-Shop', status: 'Completed', status_type: 'success', reasonCode: 'RC01', reasonText: 'Cliente verificado', amount: 2500.0, isFraud: false, riskScore: 0.08 }
  ];

  // Filter state and helpers
  typeFilter: 'all' | 'legit' | 'fraud' = 'all';

  get filter(): 'all' | 'legit' | 'fraud' {
    return this.typeFilter;
  }

  setFilter(f: 'all' | 'legit' | 'fraud') {
    this.typeFilter = f;
  }

  get totalCount(): number {
    return this.transactions.length;
  }

  get legitCount(): number {
    return this.transactions.filter(t => !t.isFraud).length;
  }

  get fraudCount(): number {
    return this.transactions.filter(t => !!t.isFraud).length;
  }

  get filteredTransactions(): Transaction[] {
    if (this.typeFilter === 'legit') {
      return this.transactions.filter(t => !t.isFraud);
    }
    if (this.typeFilter === 'fraud') {
      return this.transactions.filter(t => !!t.isFraud);
    }
    return this.transactions;
  }

  // Transaction metrics getters requested
  get totalTx(): number {
    return this.transactions.length;
  }

  get legitTx(): number {
    return this.transactions.filter(t => !t.isFraud).length;
  }

  get fraudTx(): number {
    return this.transactions.filter(t => !!t.isFraud).length;
  }

  get totalAmount(): number {
    return Number(this.transactions.reduce((s, t) => s + (t.amount || 0), 0).toFixed(2));
  }

  // Map of reason codes to human-friendly labels
  private reasonLabels: Record<string, string> = {
    RC01: 'Cliente verificado',
    RC02: 'Ubicación inusual',
    RC03: 'Velocidad de compra alta',
    RC04: 'Pago rechazado previamente',
    RC05: 'Historial de chargeback'
  };

  // Devuelve la etiqueta del motivo para mostrar en la tabla
  getReasonLabel(tx: Transaction): string {
    if (tx.reasonCode && this.reasonLabels[tx.reasonCode]) {
      return this.reasonLabels[tx.reasonCode];
    }
    if (tx.reasonText) {
      return tx.reasonText;
    }
    return '—';
  }

  AnalyticEcommerce = [
    {
      title: 'Transacciones totales',
      amount: () => String(this.totalTx),
      background: 'bg-light-primary ',
      border: 'border-primary',
      icon: 'rise',
      percentage: '',
      color: 'text-primary',
      subtitle: 'Recuento en tiempo real'
    },
    {
      title: 'Legítimas',
      amount: () => String(this.legitTx),
      background: 'bg-light-primary ',
      border: 'border-primary',
      icon: 'rise',
      percentage: '',
      color: 'text-primary',
      subtitle: 'Transacciones limpias'
    },
    {
      title: 'Fraudes',
      amount: () => String(this.fraudTx),
      background: 'bg-light-warning ',
      border: 'border-warning',
      icon: 'fall',
      percentage: '',
      color: 'text-warning',
      subtitle: 'Marcado como fraude'
    },
    {
      title: 'Importe total',
      amount: () => 'S/ ' + Number(this.totalAmount).toFixed(2),
      background: 'bg-light-warning ',
      border: 'border-warning',
      icon: 'fall',
      percentage: '',
      color: 'text-warning',
      subtitle: 'Suma de todas las transacciones'
    }
  ];

  transaction = [
    {
      background: 'text-success bg-light-success',
      icon: 'gift',
      title: 'Order #002434',
      time: 'Today, 2:00 AM',
      amount: '+ $1,430',
      percentage: '78%'
    },
    {
      background: 'text-primary bg-light-primary',
      icon: 'message',
      title: 'Order #984947',
      time: '5 August, 1:45 PM',
      amount: '- $302',
      percentage: '8%'
    },
    {
      background: 'text-danger bg-light-danger',
      icon: 'setting',
      title: 'Order #988784',
      time: '7 hours ago',
      amount: '- $682',
      percentage: '16%'
    }
  ];
}
