import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary" />
            <span className="text-xl font-bold">PMRS</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="container mx-auto px-4 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            PMRS Enterprise OS
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            The Institutional Governance Platform for modern educational institutions.
            Manage programs, students, compliance, curriculum governance, and
            ministry approvals in one unified system.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/register"
              className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90"
            >
              Start Free Trial
            </Link>
            <Link
              href="/docs"
              className="text-sm font-semibold leading-6 text-foreground"
            >
              API Documentation <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="mx-auto mt-24 max-w-5xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.name}
                className="rounded-lg border bg-card p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold">{feature.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} PMRS Enterprise OS. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    name: 'Multi-Tenant Architecture',
    description:
      'Complete tenant isolation with shared infrastructure. Each institution operates independently.',
  },
  {
    name: 'Program & Course Management',
    description:
      'Manage programs, courses, cohorts, and curriculum versions with full approval workflows.',
  },
  {
    name: 'Student Registration',
    description:
      'End-to-end admissions pipeline from application to enrollment with document verification.',
  },
  {
    name: 'Curriculum Governance',
    description:
      'Internal review workflows, ministry submission, and approval tracking for curriculum changes.',
  },
  {
    name: 'Attendance & Assessment',
    description:
      'Track attendance, manage assessments, record grades, and monitor student performance.',
  },
  {
    name: 'Compliance & Risk',
    description:
      'Incident reporting, risk register, policy management, and audit readiness dashboards.',
  },
  {
    name: 'Structured Messaging',
    description:
      'Role-based communication channels with escalation workflows from student to ministry level.',
  },
  {
    name: 'HR & Accounting',
    description:
      'Employee management, leave requests, student invoicing, payment tracking, and payroll.',
  },
  {
    name: 'Executive Dashboards',
    description:
      'Real-time dashboards for executives, program managers, and compliance officers.',
  },
];
