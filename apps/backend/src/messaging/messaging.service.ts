import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateThreadDto } from './dto/create-thread.dto';
import { SendMessageDto } from './dto/send-message.dto';

@Injectable()
export class MessagingService {
  constructor(private readonly prisma: PrismaService) {}

  async createThread(tenantId: string, dto: CreateThreadDto, createdBy: string) {
    const thread = await this.prisma.messageThread.create({
      data: {
        tenantId,
        threadType: dto.threadType,
        relatedModule: dto.relatedModule,
        relatedRecordId: dto.relatedRecordId,
        createdBy,
        visibilityScope: dto.visibilityScope,
      },
    });

    // Add creator as participant
    await this.prisma.threadParticipant.create({
      data: {
        tenantId,
        threadId: thread.id,
        userId: createdBy,
        participantRole: 'owner',
      },
    });

    // Add other participants
    if (dto.participantIds) {
      await this.prisma.threadParticipant.createMany({
        data: dto.participantIds.map((userId) => ({
          tenantId,
          threadId: thread.id,
          userId,
          participantRole: 'member',
        })),
      });
    }

    return thread;
  }

  async findAllThreads(tenantId: string, userId: string) {
    return this.prisma.messageThread.findMany({
      where: {
        tenantId,
        threadParticipants: { some: { userId } },
      },
      include: {
        threadParticipants: { include: { user: true } },
        messages: { orderBy: { sentAt: 'desc' }, take: 1 },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async findOneThread(tenantId: string, id: string) {
    const thread = await this.prisma.messageThread.findFirst({
      where: { id, tenantId },
      include: {
        threadParticipants: { include: { user: true } },
        messages: { include: { sender: true }, orderBy: { sentAt: 'asc' } },
      },
    });
    if (!thread) throw new NotFoundException('Thread not found');
    return thread;
  }

  async sendMessage(tenantId: string, dto: SendMessageDto, senderId: string) {
    return this.prisma.message.create({
      data: {
        tenantId,
        threadId: dto.threadId,
        senderId,
        messageBody: dto.messageBody,
        attachmentUrl: dto.attachmentUrl,
      },
    });
  }
}
