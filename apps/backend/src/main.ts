import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Security
  app.use(helmet());

  // CORS
  const corsOrigins = configService.get<string>('CORS_ORIGINS', 'http://localhost:3000');
  app.enableCors({
    origin: corsOrigins.split(','),
    credentials: true,
  });

  // Global prefix
  const apiPrefix = configService.get<string>('API_PREFIX', 'api/v1');
  app.setGlobalPrefix(apiPrefix);

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Swagger
  const swaggerConfig = new DocumentBuilder()
    .setTitle('PMRS Enterprise OS API')
    .setDescription('Institutional Governance Platform - API Documentation')
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('auth', 'Authentication & authorization')
    .addTag('tenants', 'Tenant management')
    .addTag('users', 'User management')
    .addTag('roles', 'Role & permission management')
    .addTag('departments', 'Department management')
    .addTag('programs', 'Program management')
    .addTag('courses', 'Course management')
    .addTag('curriculum-governance', 'Curriculum governance workflows')
    .addTag('applications', 'Admissions & applications')
    .addTag('enrollments', 'Student enrollments')
    .addTag('attendance', 'Attendance tracking')
    .addTag('assessments', 'Assessment management')
    .addTag('messaging', 'Structured messaging')
    .addTag('escalations', 'Escalation management')
    .addTag('compliance', 'Compliance & incidents')
    .addTag('policies', 'Policy management')
    .addTag('hr', 'Human resources')
    .addTag('accounting', 'Accounting & billing')
    .addTag('notifications', 'Notification service')
    .addTag('audit', 'Audit logs')
    .addTag('reports', 'Dashboard & reporting')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document);

  const port = configService.get<number>('PORT', 4000);
  await app.listen(port);
  console.log(`PMRS API running on http://localhost:${port}/${apiPrefix}`);
  console.log(`Swagger docs at http://localhost:${port}/docs`);
}

bootstrap();
