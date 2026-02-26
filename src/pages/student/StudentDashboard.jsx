import { DashboardNavbar } from '../../components/DashboardShell'
import { studentProfile, studentStats, projects } from '../../data'
import { Mail, Building2, BookOpen, FolderKanban, CheckCircle2, Clock, AlertCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function StudentDashboard() {
  return (
    <div className="flex flex-col">
      <DashboardNavbar title="Dashboard" name={studentProfile.name} />
      <div className="flex flex-col gap-6 p-4 lg:p-8">
        {/* Profile Card */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-primary-foreground">
              {studentProfile.avatar}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-card-foreground">{studentProfile.name}</h2>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Mail className="h-4 w-4" />
                  {studentProfile.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4" />
                  {studentProfile.branch}
                </span>
                <span className="flex items-center gap-1.5">
                  <Building2 className="h-4 w-4" />
                  {studentProfile.college}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total Projects" value={studentStats.totalProjects} icon={<FolderKanban className="h-5 w-5" />} color="primary" />
          <StatCard label="Completed" value={studentStats.completed} icon={<CheckCircle2 className="h-5 w-5" />} color="success" />
          <StatCard label="In Progress" value={studentStats.inProgress} icon={<Clock className="h-5 w-5" />} color="warning" />
          <StatCard label="Pending Review" value={studentStats.pendingReview} icon={<AlertCircle className="h-5 w-5" />} color="accent" />
        </div>

        {/* Recent Projects */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Recent Projects</h3>
            <Link to="/student/projects" className="text-sm font-medium text-primary hover:underline">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value, icon, color }) {
  const colorMap = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning',
    accent: 'bg-accent/10 text-accent',
  }
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${colorMap[color]}`}>
          {icon}
        </div>
      </div>
      <p className="mt-2 text-3xl font-bold text-card-foreground">{value}</p>
    </div>
  )
}

function ProjectCard({ project }) {
  const statusColor =
    project.status === 'Completed'
      ? 'bg-success/10 text-success'
      : project.status === 'In Progress'
        ? 'bg-warning/10 text-warning'
        : 'bg-accent/10 text-accent'

  return (
    <div className="flex flex-col rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="mb-3 flex items-start justify-between">
        <h4 className="text-base font-semibold text-card-foreground">{project.title}</h4>
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColor}`}>
          {project.status}
        </span>
      </div>
      <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span key={t} className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-auto">
        <div className="mb-1.5 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-medium text-card-foreground">{project.progress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-secondary">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${project.progress}%` }} />
        </div>
      </div>
      <Link
        to="/student/projects"
        className="mt-4 flex h-9 items-center justify-center rounded-lg border border-border text-sm font-medium text-card-foreground transition-colors hover:bg-secondary"
      >
        View Details
      </Link>
    </div>
  )
}
