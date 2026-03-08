# PMRS Enterprise OS

**Institutional Governance Platform** - Program Management & Registration System

A comprehensive multi-tenant platform for educational institutions to manage programs, students, compliance, curriculum governance, and ministry approvals.

## Architecture

- **Frontend**: Next.js 14 + Tailwind CSS + shadcn/ui
- **Backend**: NestJS + TypeScript + Prisma ORM
- **Database**: PostgreSQL (multi-tenant)
- **Cache/Queue**: Redis
- **Auth**: JWT + RBAC
- **API Docs**: Swagger/OpenAPI

## Project Structure

```
pmrs/
├── apps/
│   ├── backend/          # NestJS API server
│   │   ├── prisma/       # Database schema & migrations
│   │   └── src/
│   │       ├── auth/              # Authentication & authorization
│   │       ├── tenants/           # Tenant management
│   │       ├── users/             # User management
│   │       ├── roles/             # Role & permission management
│   │       ├── departments/       # Department management
│   │       ├── programs/          # Program management
│   │       ├── courses/           # Course management
│   │       ├── curriculum-governance/ # Curriculum workflows
│   │       ├── applications/      # Admissions
│   │       ├── enrollments/       # Student enrollments
│   │       ├── attendance/        # Attendance tracking
│   │       ├── assessments/       # Assessment management
│   │       ├── messaging/         # Structured messaging
│   │       ├── escalations/       # Escalation management
│   │       ├── compliance/        # Compliance & incidents
│   │       ├── policies/          # Policy management
│   │       ├── hr/                # Human resources
│   │       ├── accounting/        # Billing & payments
│   │       ├── notifications/     # Notification service
│   │       ├── audit/             # Audit logs
│   │       ├── reports/           # Dashboard & reporting
│   │       ├── admin/             # System administration
│   │       ├── common/            # Shared utilities
│   │       └── prisma/            # Prisma service
│   └── web/              # Next.js web portal
│       └── src/
│           ├── app/               # App router pages
│           ├── components/        # UI components
│           └── lib/               # Utilities
├── docker-compose.yml    # PostgreSQL + Redis
└── .github/workflows/    # CI/CD
```

## Quick Start

### Prerequisites

- Node.js >= 20
- Docker & Docker Compose
- Git

### Setup

```bash
# Clone and install
git clone <repo-url>
cd pmrs
npm install

# Start infrastructure
docker compose up -d

# Copy environment config
cp .env.example .env

# Generate Prisma client and push schema
npm run db:generate
npm run db:push

# Seed the database
npm run db:seed

# Start development servers
npm run dev:backend   # API at http://localhost:4000
npm run dev:web       # Web at http://localhost:3000
```

### API Documentation

Once the backend is running, Swagger docs are available at:
```
http://localhost:4000/docs
```

### Default Credentials

After seeding:
- **Tenant Code**: `DEMO001`
- **Email**: `admin@demo.pmrs.local`
- **Password**: `Admin@123`

## Development

```bash
# Backend
npm run dev:backend        # Start with hot reload
npm run build:backend      # Build for production
npm run test               # Run tests
npm run db:migrate         # Run migrations
npm run db:studio          # Open Prisma Studio

# Frontend
npm run dev:web            # Start dev server
npm run build:web          # Build for production

# Both
npm run build              # Build everything
npm run lint               # Lint everything
```

## Key Features

### Multi-Tenant Architecture
Every record is scoped by `tenant_id`. Complete data isolation between institutions with shared infrastructure.

### RBAC (Role-Based Access Control)
Database-driven permission model with roles: `super_admin`, `admin`, `executive`, `program_manager`, `curriculum_manager`, `compliance_officer`, `trainer`, `student`, `registrar`, `finance`, `hr_manager`.

### Curriculum Governance Workflow
1. Curriculum Manager creates change request
2. Internal review (Executive + Program + Academic)
3. Compliance validation
4. Ministry submission
5. Ministry decision (approve/reject/return)
6. Course version activation

### Dashboard & Reporting
- Executive Dashboard (enrollments, cohorts, compliance)
- Program Manager Dashboard (assignments, attendance, escalations)
- Compliance Dashboard (incidents, policies, audits)

### Structured Messaging & Escalation
Role-based communication with escalation path:
Student -> Trainer -> Program Manager -> Department Head -> Executive -> Ministry

## Database Schema

The schema covers 9 domains with 40+ tables:
1. Tenant & Identity (tenants, users, roles, permissions, departments)
2. Academic Operations (programs, courses, cohorts, students, trainers)
3. Registration & Admissions (applications, enrollments, registrations)
4. Attendance & Assessment (sessions, records, submissions, results)
5. Curriculum Governance (change requests, reviews, ministry submissions)
6. Messaging & Escalation (threads, messages, escalations)
7. Compliance & Risk (incidents, risk register, policies, audits)
8. HR & Finance (employees, leave, payroll, invoices, payments)
9. Audit & System Controls (audit logs, login logs, API keys, webhooks)

## MVP Build Phases

- **Phase 1**: Core (tenants, users, roles, programs, courses, students, attendance, dashboards)
- **Phase 2**: Governance (curriculum workflows, ministry approvals, policies, compliance)
- **Phase 3**: Communication (messaging, escalations, notifications, incidents)
- **Phase 4**: Operations (HR, accounting, document management, analytics)
- **Phase 5**: Mobile & Integrations (mobile apps, SSO, payment gateways)

## License

Proprietary. All rights reserved.
