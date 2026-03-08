import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding PMRS database...');

  // Create default tenant
  const tenant = await prisma.tenant.upsert({
    where: { tenantCode: 'DEMO001' },
    update: {},
    create: {
      tenantName: 'Demo Institution',
      tenantCode: 'DEMO001',
      tenantType: 'college',
      country: 'ZA',
      regulatorRequired: true,
      subscriptionPlan: 'standard',
      status: 'active',
    },
  });
  console.log(`Created tenant: ${tenant.tenantName}`);

  // Create default permissions
  const permissionData = [
    { permissionKey: 'users.create', permissionName: 'Create Users', moduleName: 'users' },
    { permissionKey: 'users.read', permissionName: 'Read Users', moduleName: 'users' },
    { permissionKey: 'users.update', permissionName: 'Update Users', moduleName: 'users' },
    { permissionKey: 'users.delete', permissionName: 'Delete Users', moduleName: 'users' },
    { permissionKey: 'programs.create', permissionName: 'Create Programs', moduleName: 'programs' },
    { permissionKey: 'programs.read', permissionName: 'Read Programs', moduleName: 'programs' },
    { permissionKey: 'programs.update', permissionName: 'Update Programs', moduleName: 'programs' },
    { permissionKey: 'courses.create', permissionName: 'Create Courses', moduleName: 'courses' },
    { permissionKey: 'courses.read', permissionName: 'Read Courses', moduleName: 'courses' },
    { permissionKey: 'courses.update', permissionName: 'Update Courses', moduleName: 'courses' },
    {
      permissionKey: 'curriculum.manage',
      permissionName: 'Manage Curriculum',
      moduleName: 'curriculum-governance',
    },
    {
      permissionKey: 'compliance.manage',
      permissionName: 'Manage Compliance',
      moduleName: 'compliance',
    },
    { permissionKey: 'reports.view', permissionName: 'View Reports', moduleName: 'reports' },
    { permissionKey: 'admin.access', permissionName: 'Admin Access', moduleName: 'admin' },
  ];

  for (const perm of permissionData) {
    await prisma.permission.upsert({
      where: { permissionKey: perm.permissionKey },
      update: {},
      create: perm,
    });
  }
  console.log(`Created ${permissionData.length} permissions`);

  // Create default roles
  const adminRole = await prisma.role.upsert({
    where: { tenantId_roleName: { tenantId: tenant.id, roleName: 'admin' } },
    update: {},
    create: {
      tenantId: tenant.id,
      roleName: 'admin',
      roleType: 'system',
    },
  });

  const trainerRole = await prisma.role.upsert({
    where: { tenantId_roleName: { tenantId: tenant.id, roleName: 'trainer' } },
    update: {},
    create: {
      tenantId: tenant.id,
      roleName: 'trainer',
      roleType: 'system',
    },
  });

  const studentRole = await prisma.role.upsert({
    where: { tenantId_roleName: { tenantId: tenant.id, roleName: 'student' } },
    update: {},
    create: {
      tenantId: tenant.id,
      roleName: 'student',
      roleType: 'system',
    },
  });

  await prisma.role.upsert({
    where: { tenantId_roleName: { tenantId: tenant.id, roleName: 'program_manager' } },
    update: {},
    create: {
      tenantId: tenant.id,
      roleName: 'program_manager',
      roleType: 'system',
    },
  });

  await prisma.role.upsert({
    where: { tenantId_roleName: { tenantId: tenant.id, roleName: 'compliance_officer' } },
    update: {},
    create: {
      tenantId: tenant.id,
      roleName: 'compliance_officer',
      roleType: 'system',
    },
  });

  await prisma.role.upsert({
    where: { tenantId_roleName: { tenantId: tenant.id, roleName: 'executive' } },
    update: {},
    create: {
      tenantId: tenant.id,
      roleName: 'executive',
      roleType: 'system',
    },
  });

  console.log('Created default roles');

  // Create admin user
  const passwordHash = await bcrypt.hash('Admin@123', 12);
  const adminUser = await prisma.user.upsert({
    where: { tenantId_email: { tenantId: tenant.id, email: 'admin@demo.pmrs.local' } },
    update: {},
    create: {
      tenantId: tenant.id,
      firstName: 'System',
      lastName: 'Administrator',
      email: 'admin@demo.pmrs.local',
      passwordHash,
      status: 'active',
    },
  });

  // Assign admin role
  await prisma.userRole.upsert({
    where: {
      tenantId_userId_roleId: {
        tenantId: tenant.id,
        userId: adminUser.id,
        roleId: adminRole.id,
      },
    },
    update: {},
    create: {
      tenantId: tenant.id,
      userId: adminUser.id,
      roleId: adminRole.id,
    },
  });
  console.log(`Created admin user: ${adminUser.email}`);

  // Create a department
  const dept = await prisma.department.upsert({
    where: { id: 'seed-dept-it' },
    update: {},
    create: {
      id: 'seed-dept-it',
      tenantId: tenant.id,
      departmentName: 'Information Technology',
      departmentType: 'academic',
      status: 'active',
    },
  });

  // Create a program
  const program = await prisma.program.upsert({
    where: { tenantId_code: { tenantId: tenant.id, code: 'DIT-2024' } },
    update: {},
    create: {
      tenantId: tenant.id,
      programName: 'Diploma in Information Technology',
      code: 'DIT-2024',
      departmentId: dept.id,
      qualificationLevel: 'diploma',
      status: 'active',
    },
  });
  console.log(`Created program: ${program.programName}`);

  // Suppress unused variable warnings
  void trainerRole;
  void studentRole;

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
