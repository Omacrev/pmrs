import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';

@Injectable()
export class ApplicationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(tenantId: string, dto: CreateApplicationDto, createdBy: string) {
    return this.prisma.application.create({
      data: { ...dto, tenantId, createdBy },
    });
  }

  async findAll(tenantId: string) {
    return this.prisma.application.findMany({
      where: { tenantId },
      include: { program: true, applicationDocuments: true },
      orderBy: { submittedAt: 'desc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const app = await this.prisma.application.findFirst({
      where: { id, tenantId },
      include: { program: true, applicationDocuments: true },
    });
    if (!app) throw new NotFoundException('Application not found');
    return app;
  }

  async update(tenantId: string, id: string, dto: UpdateApplicationDto, updatedBy: string) {
    await this.findOne(tenantId, id);
    return this.prisma.application.update({ where: { id }, data: { ...dto, updatedBy } });
  }
}
