import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(tenantId: string, dto: CreateCourseDto, createdBy: string) {
    return this.prisma.course.create({
      data: { ...dto, tenantId, createdBy },
    });
  }

  async findAll(tenantId: string) {
    return this.prisma.course.findMany({
      where: { tenantId },
      include: { program: true, courseVersions: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const course = await this.prisma.course.findFirst({
      where: { id, tenantId },
      include: { program: true, courseVersions: true, assessments: true },
    });
    if (!course) throw new NotFoundException('Course not found');
    return course;
  }

  async update(tenantId: string, id: string, dto: UpdateCourseDto, updatedBy: string) {
    await this.findOne(tenantId, id);
    return this.prisma.course.update({ where: { id }, data: { ...dto, updatedBy } });
  }

  async remove(tenantId: string, id: string, updatedBy: string) {
    await this.findOne(tenantId, id);
    return this.prisma.course.update({
      where: { id },
      data: { status: 'archived', updatedBy },
    });
  }
}
