import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAssessmentDto } from './dto/create-assessment.dto';
import { UpdateAssessmentDto } from './dto/update-assessment.dto';
import { SubmitAssessmentDto } from './dto/submit-assessment.dto';
import { GradeAssessmentDto } from './dto/grade-assessment.dto';

@Injectable()
export class AssessmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(tenantId: string, dto: CreateAssessmentDto, createdBy: string) {
    return this.prisma.assessment.create({
      data: { ...dto, tenantId, createdBy },
    });
  }

  async findAll(tenantId: string) {
    return this.prisma.assessment.findMany({
      where: { tenantId },
      include: { course: true },
      orderBy: { dueDate: 'asc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const assessment = await this.prisma.assessment.findFirst({
      where: { id, tenantId },
      include: { course: true, assessmentSubmissions: true, assessmentResults: true },
    });
    if (!assessment) throw new NotFoundException('Assessment not found');
    return assessment;
  }

  async update(tenantId: string, id: string, dto: UpdateAssessmentDto, updatedBy: string) {
    await this.findOne(tenantId, id);
    return this.prisma.assessment.update({ where: { id }, data: { ...dto, updatedBy } });
  }

  async submitAssessment(tenantId: string, dto: SubmitAssessmentDto) {
    return this.prisma.assessmentSubmission.create({
      data: { ...dto, tenantId },
    });
  }

  async gradeAssessment(tenantId: string, dto: GradeAssessmentDto, gradedBy: string) {
    return this.prisma.assessmentResult.create({
      data: { ...dto, tenantId, gradedBy, gradedAt: new Date() },
    });
  }
}
