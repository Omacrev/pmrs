import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateChangeRequestDto } from './dto/create-change-request.dto';
import { CreateReviewDto } from './dto/create-review.dto';
import { CreateMinistrySubmissionDto } from './dto/create-ministry-submission.dto';

@Injectable()
export class CurriculumGovernanceService {
  constructor(private readonly prisma: PrismaService) {}

  // Change Requests
  async createChangeRequest(tenantId: string, dto: CreateChangeRequestDto, requestedBy: string) {
    return this.prisma.curriculumChangeRequest.create({
      data: { ...dto, tenantId, requestedBy },
    });
  }

  async findAllChangeRequests(tenantId: string) {
    return this.prisma.curriculumChangeRequest.findMany({
      where: { tenantId },
      include: { course: true, requestedByUser: true, curriculumReviews: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOneChangeRequest(tenantId: string, id: string) {
    const request = await this.prisma.curriculumChangeRequest.findFirst({
      where: { id, tenantId },
      include: {
        course: true,
        requestedByUser: true,
        curriculumReviews: { include: { reviewer: true } },
        ministrySubmissions: { include: { ministryDecisions: true } },
      },
    });
    if (!request) throw new NotFoundException('Change request not found');
    return request;
  }

  // Reviews
  async createReview(tenantId: string, dto: CreateReviewDto, reviewerId: string) {
    return this.prisma.curriculumReview.create({
      data: { ...dto, tenantId, reviewerId },
    });
  }

  // Ministry Submissions
  async createMinistrySubmission(tenantId: string, dto: CreateMinistrySubmissionDto) {
    return this.prisma.ministrySubmission.create({
      data: { ...dto, tenantId },
    });
  }

  async findAllMinistrySubmissions(tenantId: string) {
    return this.prisma.ministrySubmission.findMany({
      where: { tenantId },
      include: { changeRequest: true, ministryDecisions: true },
      orderBy: { submissionDate: 'desc' },
    });
  }

  // Ministry Decisions
  async recordMinistryDecision(
    tenantId: string,
    data: {
      ministrySubmissionId: string;
      decision: string;
      decisionNotes?: string;
      effectiveDate?: Date;
    },
  ) {
    return this.prisma.ministryDecision.create({
      data: { ...data, tenantId },
    });
  }
}
