import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';

@Injectable()
export class DepartmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(tenantId: string, dto: CreateDepartmentDto, createdBy: string) {
    return this.prisma.department.create({
      data: { ...dto, tenantId, createdBy },
    });
  }

  async findAll(tenantId: string) {
    return this.prisma.department.findMany({
      where: { tenantId },
      include: { childDepartments: true },
      orderBy: { departmentName: 'asc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const dept = await this.prisma.department.findFirst({
      where: { id, tenantId },
      include: { childDepartments: true, programs: true },
    });
    if (!dept) throw new NotFoundException('Department not found');
    return dept;
  }

  async update(tenantId: string, id: string, dto: UpdateDepartmentDto, updatedBy: string) {
    await this.findOne(tenantId, id);
    return this.prisma.department.update({ where: { id }, data: { ...dto, updatedBy } });
  }

  async remove(tenantId: string, id: string, updatedBy: string) {
    await this.findOne(tenantId, id);
    return this.prisma.department.update({
      where: { id },
      data: { status: 'archived', updatedBy },
    });
  }
}
