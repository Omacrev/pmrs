import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { CreateLeaveRequestDto } from './dto/create-leave-request.dto';

@Injectable()
export class HrService {
  constructor(private readonly prisma: PrismaService) {}

  async createEmployee(tenantId: string, dto: CreateEmployeeDto) {
    return this.prisma.employee.create({
      data: { ...dto, tenantId },
    });
  }

  async findAllEmployees(tenantId: string) {
    return this.prisma.employee.findMany({
      where: { tenantId },
      include: { user: true, department: true },
      orderBy: { employmentStart: 'desc' },
    });
  }

  async findOneEmployee(tenantId: string, id: string) {
    const employee = await this.prisma.employee.findFirst({
      where: { id, tenantId },
      include: { user: true, department: true, leaveRequests: true },
    });
    if (!employee) throw new NotFoundException('Employee not found');
    return employee;
  }

  async createLeaveRequest(tenantId: string, dto: CreateLeaveRequestDto) {
    return this.prisma.leaveRequest.create({
      data: { ...dto, tenantId },
    });
  }

  async findAllLeaveRequests(tenantId: string) {
    return this.prisma.leaveRequest.findMany({
      where: { tenantId },
      include: { employee: { include: { user: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateLeaveRequest(tenantId: string, id: string, approvalStatus: string) {
    const leave = await this.prisma.leaveRequest.findFirst({ where: { id, tenantId } });
    if (!leave) throw new NotFoundException('Leave request not found');
    return this.prisma.leaveRequest.update({
      where: { id },
      data: { approvalStatus },
    });
  }
}
