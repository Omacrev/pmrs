import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AccountingService } from './accounting.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { RecordPaymentDto } from './dto/record-payment.dto';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';

@ApiTags('accounting')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('accounting')
export class AccountingController {
  constructor(private readonly accountingService: AccountingService) {}

  @Post('invoices')
  @Roles('admin', 'finance')
  @ApiOperation({ summary: 'Create student invoice' })
  createInvoice(@TenantId() tenantId: string, @Body() dto: CreateInvoiceDto) {
    return this.accountingService.createInvoice(tenantId, dto);
  }

  @Get('invoices')
  @Roles('admin', 'finance')
  @ApiOperation({ summary: 'List invoices' })
  findAllInvoices(@TenantId() tenantId: string) {
    return this.accountingService.findAllInvoices(tenantId);
  }

  @Get('invoices/:id')
  @ApiOperation({ summary: 'Get invoice by ID' })
  findOneInvoice(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.accountingService.findOneInvoice(tenantId, id);
  }

  @Post('payments')
  @Roles('admin', 'finance')
  @ApiOperation({ summary: 'Record payment' })
  recordPayment(@TenantId() tenantId: string, @Body() dto: RecordPaymentDto) {
    return this.accountingService.recordPayment(tenantId, dto);
  }

  @Get('payments')
  @Roles('admin', 'finance')
  @ApiOperation({ summary: 'List payments' })
  findAllPayments(@TenantId() tenantId: string) {
    return this.accountingService.findAllPayments(tenantId);
  }

  @Post('expenses')
  @Roles('admin', 'finance')
  @ApiOperation({ summary: 'Record expense' })
  createExpense(@TenantId() tenantId: string, @Body() dto: CreateExpenseDto) {
    return this.accountingService.createExpense(tenantId, dto);
  }

  @Get('expenses')
  @Roles('admin', 'finance')
  @ApiOperation({ summary: 'List expenses' })
  findAllExpenses(@TenantId() tenantId: string) {
    return this.accountingService.findAllExpenses(tenantId);
  }

  @Get('payroll')
  @Roles('admin', 'finance')
  @ApiOperation({ summary: 'List payroll runs' })
  findAllPayrollRuns(@TenantId() tenantId: string) {
    return this.accountingService.findAllPayrollRuns(tenantId);
  }
}
