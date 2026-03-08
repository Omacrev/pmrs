import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async getSystemStats() {
    const [totalTenants, totalUsers, totalStudents] = await Promise.all([
      this.prisma.tenant.count(),
      this.prisma.user.count(),
      this.prisma.student.count(),
    ]);

    return { totalTenants, totalUsers, totalStudents };
  }

  async getApiKeys(tenantId: string) {
    return this.prisma.apiKey.findMany({
      where: { tenantId },
      select: { id: true, keyName: true, scopes: true, status: true, expiresAt: true },
    });
  }

  async getWebhookEvents(tenantId: string) {
    return this.prisma.webhookEvent.findMany({
      where: { tenantId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }
}
