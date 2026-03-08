import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { AssignRoleDto } from './dto/assign-role.dto';

@Injectable()
export class RolesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(tenantId: string, dto: CreateRoleDto) {
    const existing = await this.prisma.role.findUnique({
      where: { tenantId_roleName: { tenantId, roleName: dto.roleName } },
    });
    if (existing) throw new ConflictException('Role already exists');
    return this.prisma.role.create({ data: { ...dto, tenantId } });
  }

  async findAll(tenantId: string) {
    return this.prisma.role.findMany({
      where: { tenantId },
      include: { rolePermissions: { include: { permission: true } } },
    });
  }

  async findOne(tenantId: string, id: string) {
    const role = await this.prisma.role.findFirst({
      where: { id, tenantId },
      include: { rolePermissions: { include: { permission: true } } },
    });
    if (!role) throw new NotFoundException('Role not found');
    return role;
  }

  async update(tenantId: string, id: string, dto: UpdateRoleDto) {
    await this.findOne(tenantId, id);
    return this.prisma.role.update({ where: { id }, data: dto });
  }

  async assignRoleToUser(tenantId: string, dto: AssignRoleDto) {
    return this.prisma.userRole.create({
      data: { tenantId, userId: dto.userId, roleId: dto.roleId },
    });
  }

  async removeRoleFromUser(tenantId: string, userId: string, roleId: string) {
    const userRole = await this.prisma.userRole.findFirst({
      where: { tenantId, userId, roleId },
    });
    if (!userRole) throw new NotFoundException('User role assignment not found');
    return this.prisma.userRole.delete({ where: { id: userRole.id } });
  }
}
