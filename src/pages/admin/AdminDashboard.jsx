import { DashboardNavbar } from '../../components/DashboardShell'
import { adminStats, allStudents, allProjects } from '../../data'
import { Users, FolderKanban, AlertCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AdminDashboard() {
  return (
    <div className="flex flex-col">
      <DashboardNavbar title="Admin Dashboard" name="Dr Sharma" />
      <div className="flex flex-col gap-6 p-4 lg:p-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">Total Students</p>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Users className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-2 text-3xl font-bold text-card-foreground">{adminStats.totalStudents}</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">Total Projects</p>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <FolderKanban className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-2 text-3xl font-bold text-card-foreground">{adminStats.totalProjects}</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">Pending Reviews</p>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/10 text-warning">
                <AlertCircle className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-2 text-3xl font-bold text-card-foreground">{adminStats.pendingReviews}</p>
          </div>
        </div>

        {/* Recent Students */}
        <div className="rounded-xl border border-border bg-card shadow-sm">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h3 className="text-base font-semibold text-card-foreground">Recent Students</h3>
            <Link to="/admin/students" className="text-sm font-medium text-primary hover:underline">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Name</th>
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Email</th>
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Branch</th>
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Projects</th>
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Progress</th>
                </tr>
              </thead>
              <tbody>
                {allStudents.slice(0, 5).map((student) => (
                  <tr key={student.id} className="border-b border-border last:border-0">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                          {student.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <span className="text-sm font-medium text-card-foreground">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-muted-foreground">{student.email}</td>
                    <td className="px-5 py-3.5">
                      <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">{student.branch}</span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-card-foreground">{student.projects}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-20 overflow-hidden rounded-full bg-secondary">
                          <div className="h-full rounded-full bg-primary" style={{ width: `${student.progress}%` }} />
                        </div>
                        <span className="text-xs font-medium text-muted-foreground">{student.progress}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Projects */}
        <div className="rounded-xl border border-border bg-card shadow-sm">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h3 className="text-base font-semibold text-card-foreground">Recent Projects</h3>
            <Link to="/admin/projects" className="text-sm font-medium text-primary hover:underline">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Student</th>
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Project</th>
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Progress</th>
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {allProjects.slice(0, 5).map((project) => {
                  const statusColor =
                    project.status === 'Completed'
                      ? 'bg-success/10 text-success'
                      : project.status === 'In Progress'
                        ? 'bg-warning/10 text-warning'
                        : 'bg-accent/10 text-accent'
                  return (
                    <tr key={project.id} className="border-b border-border last:border-0">
                      <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">{project.student}</td>
                      <td className="px-5 py-3.5 text-sm text-muted-foreground">{project.title}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-20 overflow-hidden rounded-full bg-secondary">
                            <div className="h-full rounded-full bg-primary" style={{ width: `${project.progress}%` }} />
                          </div>
                          <span className="text-xs font-medium text-muted-foreground">{project.progress}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColor}`}>{project.status}</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
