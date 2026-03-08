import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { RecordPaymentDto } from './dto/record-payment.dto';
import { CreateExpenseDto } from './dto/create-expense.dto';

@Injectable()
export class AccountingService {
  constructor(private readonly prisma: PrismaService) {}

  // Invoices
  async createInvoice(tenantId: string, dto: CreateInvoiceDto) {
    return this.prisma.studentInvoice.create({
      data: { ...dto, tenantId },
    });
  }

  async findAllInvoices(tenantId: string) {
    return this.prisma.studentInvoice.findMany({
      where: { tenantId },
      include: { student: { include: { user: true } }, payments: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOneInvoice(tenantId: string, id: string) {
    const invoice = await this.prisma.studentInvoice.findFirst({
      where: { id, tenantId },
      include: { student: { include: { user: true } }, payments: true },
    });
    if (!invoice) throw new NotFoundException('Invoice not found');
    return invoice;
  }

  // Payments
  async recordPayment(tenantId: string, dto: RecordPaymentDto) {
    return this.prisma.payment.create({
      data: { ...dto, tenantId },
    });
  }

  async findAllPayments(tenantId: string) {
    return this.prisma.payment.findMany({
      where: { tenantId },
      include: { invoice: true },
      orderBy: { paidAt: 'desc' },
    });
  }

  // Expenses
  async createExpense(tenantId: string, dto: CreateExpenseDto) {
    return this.prisma.expenseRecord.create({
      data: { ...dto, tenantId },
    });
  }

  async findAllExpenses(tenantId: string) {
    return this.prisma.expenseRecord.findMany({
      where: { tenantId },
      include: { department: true },
      orderBy: { expenseDate: 'desc' },
    });
  }

  // Payroll
  async findAllPayrollRuns(tenantId: string) {
    return this.prisma.payrollRun.findMany({
      where: { tenantId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
