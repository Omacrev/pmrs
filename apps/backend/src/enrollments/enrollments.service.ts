import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { UpdateEnrollmentDto } from './dto/update-enrollment.dto';

@Injectable()
export class EnrollmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(tenantId: string, dto: CreateEnrollmentDto, createdBy: string) {
    return this.prisma.enrollment.create({
      data: { ...dto, tenantId, createdBy },
    });
  }

  async findAll(tenantId: string) {
    return this.prisma.enrollment.findMany({
      where: { tenantId },
      include: { student: { include: { user: true } }, course: true, cohort: true },
      orderBy: { enrolledAt: 'desc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const enrollment = await this.prisma.enrollment.findFirst({
      where: { id, tenantId },
      include: { student: { include: { user: true } }, course: true, cohort: true },
    });
    if (!enrollment) throw new NotFoundException('Enrollment not found');
    return enrollment;
  }

  async update(tenantId: string, id: string, dto: UpdateEnrollmentDto, updatedBy: string) {
    await this.findOne(tenantId, id);
    return this.prisma.enrollment.update({ where: { id }, data: { ...dto, updatedBy } });
  }
}
