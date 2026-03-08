import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIncidentDto } from './dto/create-incident.dto';
import { UpdateIncidentDto } from './dto/update-incident.dto';
import { CreateRiskDto } from './dto/create-risk.dto';

@Injectable()
export class ComplianceService {
  constructor(private readonly prisma: PrismaService) {}

  // Incidents
  async createIncident(tenantId: string, dto: CreateIncidentDto, reportedBy: string) {
    return this.prisma.incident.create({
      data: { ...dto, tenantId, reportedBy },
    });
  }

  async findAllIncidents(tenantId: string) {
    return this.prisma.incident.findMany({
      where: { tenantId },
      include: { reporter: true, assignee: true },
      orderBy: { occurredAt: 'desc' },
    });
  }

  async findOneIncident(tenantId: string, id: string) {
    const incident = await this.prisma.incident.findFirst({
      where: { id, tenantId },
      include: { reporter: true, assignee: true },
    });
    if (!incident) throw new NotFoundException('Incident not found');
    return incident;
  }

  async updateIncident(tenantId: string, id: string, dto: UpdateIncidentDto) {
    await this.findOneIncident(tenantId, id);
    return this.prisma.incident.update({ where: { id }, data: dto });
  }

  // Risk Register
  async createRisk(tenantId: string, dto: CreateRiskDto) {
    return this.prisma.riskRegister.create({
      data: { ...dto, tenantId },
    });
  }

  async findAllRisks(tenantId: string) {
    return this.prisma.riskRegister.findMany({
      where: { tenantId },
      include: { owner: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Audits
  async findAllAudits(tenantId: string) {
    return this.prisma.audit.findMany({
      where: { tenantId },
      orderBy: { startDate: 'desc' },
    });
  }
}
