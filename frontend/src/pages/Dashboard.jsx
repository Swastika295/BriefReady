import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  FilePlus2,
  ArrowRight,
  FolderOpen,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import Button from '../components/Button';
import { SkeletonBlock } from '../components/Loading';
import { briefService } from '../services/briefService';
import { formatDate, getReadinessMeta, normalizeErrorMessage } from '../utils/formatters';

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const list = await briefService.listRequests();
      setProjects(Array.isArray(list) ? list : []);
    } catch (err) {
      setError(normalizeErrorMessage(err, 'Unable to load dashboard projects.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const totalProjects = projects.length;
  const completedBriefs = projects.filter(
    (p) =>
      p.has_brief ||
      p.brief_generated ||
      ['brief_generated', 'completed', 'ready'].includes(String(p.status || '').toLowerCase())
  ).length;

  const pendingClarifications = projects.reduce((sum, p) => {
    const count =
      p.pending_clarifications ??
      p.questions_count ??
      p.missing_count ??
      (String(p.status || '').toLowerCase().includes('clarif') ? 1 : 0);
    return sum + (Number(count) || 0);
  }, 0);

  const scoredProjects = projects.filter(
    (p) => p.readiness_score !== null && p.readiness_score !== undefined
  );
  const avgReadiness =
    scoredProjects.length > 0
      ? Math.round(
          scoredProjects.reduce((acc, p) => acc + Number(p.readiness_score || 0), 0) /
            scoredProjects.length
        )
      : null;

  const recentProjects = [...projects]
    .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
    .slice(0, 5);

  return (
    <div className="space-y-10">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-ivory-300 pb-6">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-charcoal-900">Welcome back!</h1>
          <p className="mt-1 text-sm text-charcoal-700">
            Let&apos;s turn your project ideas into clear plans.
          </p>
        </div>

        <Link to="/create">
          <Button>
            <FilePlus2 className="w-4 h-4" />
            Create New Brief
          </Button>
        </Link>
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 rounded-xl bg-status-redBg border border-status-redBorder flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-sm text-status-redText">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
          <Button variant="outline" size="sm" onClick={loadProjects}>
            <RefreshCw className="w-3.5 h-3.5" />
            Retry
          </Button>
        </div>
      )}

      {/* Quick Statistics Strip */}
      <section aria-label="Workspace Statistics">
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <SkeletonBlock key={n} className="h-24" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-ivory-100 border border-ivory-300 rounded-2xl p-6">
            <div>
              <p className="text-xs font-medium text-charcoal-700">Total Projects</p>
              <p className="mt-2 text-3xl font-semibold text-charcoal-900">{totalProjects}</p>
            </div>
            <div className="border-l border-ivory-300 pl-6">
              <p className="text-xs font-medium text-charcoal-700">Completed Briefs</p>
              <p className="mt-2 text-3xl font-semibold text-charcoal-900">{completedBriefs}</p>
            </div>
            <div className="lg:border-l lg:border-ivory-300 lg:pl-6">
              <p className="text-xs font-medium text-charcoal-700">Pending Clarifications</p>
              <p className="mt-2 text-3xl font-semibold text-charcoal-900">
                {pendingClarifications}
              </p>
            </div>
            <div className="border-l border-ivory-300 pl-6">
              <p className="text-xs font-medium text-charcoal-700">Avg. Readiness Score</p>
              <p className="mt-2 text-3xl font-semibold text-charcoal-900">
                {avgReadiness !== null ? `${avgReadiness}%` : 'â€”'}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Prominent Create New Brief Banner */}
      <section className="rounded-2xl bg-ivory-100 border border-ivory-300 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-taupe-600">
            No-Guess Requirement Engine
          </span>
          <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
            Start a New Requirement Analysis
          </h2>
          <p className="text-sm text-charcoal-700 leading-relaxed">
            Paste a raw client email or discovery note. BriefReady will isolate confirmed facts,
            expose ambiguities, and prepare client clarification questions.
          </p>
        </div>
        <Link to="/create" className="shrink-0">
          <Button size="lg">
            Create New Brief
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </section>

      {/* Recent Projects */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-charcoal-900">Recent Projects</h2>
          {projects.length > 0 && (
            <Link
              to="/projects"
              className="text-xs font-medium text-taupe-700 hover:text-charcoal-900 inline-flex items-center gap-1"
            >
              <span>View all projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <SkeletonBlock key={i} className="h-16" />
            ))}
          </div>
        ) : recentProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ivory-300 bg-ivory-100/60 p-12 text-center">
            <FolderOpen className="w-8 h-8 text-taupe-500 mx-auto" />
            <h3 className="mt-3 text-base font-semibold text-charcoal-900">No projects yet</h3>
            <p className="mt-1 text-sm text-charcoal-700 max-w-md mx-auto">
              Submit your first client request to analyse requirements, calculate readiness, and
              build a structured project brief.
            </p>
            <div className="mt-5">
              <Link to="/create">
                <Button size="sm">Create Your First Brief</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-ivory-50 border border-ivory-300 rounded-xl overflow-hidden divide-y divide-ivory-300">
            {recentProjects.map((project) => {
              const id = project.id || project.request_id;
              const readiness = getReadinessMeta(project.readiness_score);
              const statusLabel = project.status || 'Analysed';

              return (
                <div
                  key={id}
                  className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-ivory-100/70 transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-semibold text-charcoal-900 truncate">
                      {project.title || `Project Request #${id}`}
                    </p>
                    <p className="text-xs text-charcoal-700">
                      Created {formatDate(project.created_at)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${readiness.bgClass} ${readiness.colorClass}`}
                    >
                      {project.readiness_score !== null && project.readiness_score !== undefined
                        ? `Readiness: ${project.readiness_score}%`
                        : readiness.label}
                    </span>

                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-ivory-200 text-charcoal-800 capitalize">
                      {String(statusLabel).replace(/_/g, ' ')}
                    </span>

                    <Link to={`/projects/${id}/analysis`}>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
