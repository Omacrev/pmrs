import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePolicyDto } from './dto/create-policy.dto';
import { UpdatePolicyDto } from './dto/update-policy.dto';

@Injectable()
export class PoliciesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(tenantId: string, dto: CreatePolicyDto, createdBy: string) {
    return this.prisma.policy.create({
      data: { ...dto, tenantId, createdBy },
    });
  }

  async findAll(tenantId: string) {
    return this.prisma.policy.findMany({
      where: { tenantId },
      include: { policyVersions: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const policy = await this.prisma.policy.findFirst({
      where: { id, tenantId },
      include: { policyVersions: { orderBy: { versionNo: 'desc' } } },
    });
    if (!policy) throw new NotFoundException('Policy not found');
    return policy;
  }

  async update(tenantId: string, id: string, dto: UpdatePolicyDto, updatedBy: string) {
    await this.findOne(tenantId, id);
    return this.prisma.policy.update({ where: { id }, data: { ...dto, updatedBy } });
  }

  async acknowledge(tenantId: string, policyVersionId: string, userId: string) {
    return this.prisma.policyAcknowledgement.create({
      data: { tenantId, policyVersionId, userId },
    });
  }
}
