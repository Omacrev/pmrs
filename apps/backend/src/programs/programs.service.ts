import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProgramDto } from './dto/create-program.dto';
import { UpdateProgramDto } from './dto/update-program.dto';

@Injectable()
export class ProgramsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(tenantId: string, dto: CreateProgramDto, createdBy: string) {
    return this.prisma.program.create({
      data: { ...dto, tenantId, createdBy },
    });
  }

  async findAll(tenantId: string) {
    return this.prisma.program.findMany({
      where: { tenantId },
      include: { department: true, cohorts: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const program = await this.prisma.program.findFirst({
      where: { id, tenantId },
      include: { department: true, courses: true, cohorts: true },
    });
    if (!program) throw new NotFoundException('Program not found');
    return program;
  }

  async update(tenantId: string, id: string, dto: UpdateProgramDto, updatedBy: string) {
    await this.findOne(tenantId, id);
    return this.prisma.program.update({ where: { id }, data: { ...dto, updatedBy } });
  }

  async remove(tenantId: string, id: string, updatedBy: string) {
    await this.findOne(tenantId, id);
    return this.prisma.program.update({
      where: { id },
      data: { status: 'archived', updatedBy },
    });
  }
}
