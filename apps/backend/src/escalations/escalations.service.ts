import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEscalationDto } from './dto/create-escalation.dto';
import { UpdateEscalationDto } from './dto/update-escalation.dto';

@Injectable()
export class EscalationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(tenantId: string, dto: CreateEscalationDto, initiatedBy: string) {
    return this.prisma.escalation.create({
      data: { ...dto, tenantId, initiatedBy },
    });
  }

  async findAll(tenantId: string) {
    return this.prisma.escalation.findMany({
      where: { tenantId },
      include: { initiator: true, escalationHistory: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const escalation = await this.prisma.escalation.findFirst({
      where: { id, tenantId },
      include: { initiator: true, escalationHistory: true },
    });
    if (!escalation) throw new NotFoundException('Escalation not found');
    return escalation;
  }

  async update(tenantId: string, id: string, dto: UpdateEscalationDto) {
    await this.findOne(tenantId, id);
    return this.prisma.escalation.update({ where: { id }, data: dto });
  }

  async addHistory(
    tenantId: string,
    escalationId: string,
    data: { fromRole: string; toRole: string; actionTaken: string; actionNotes?: string },
  ) {
    return this.prisma.escalationHistory.create({
      data: { ...data, tenantId, escalationId },
    });
  }
}
