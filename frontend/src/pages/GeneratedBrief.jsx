import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Edit3,
  Save,
  Copy,
  Check,
  Printer,
  ArrowLeft,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import Button from '../components/Button';
import Loading from '../components/Loading';
import { briefService } from '../services/briefService';
import { useToast } from '../context/ToastContext';
import { enforceNoGuessValue, normalizeErrorMessage } from '../utils/formatters';

const BRIEF_SECTIONS = [
  { key: 'project_title', label: '1. Project Title', multiline: false },
  { key: 'project_overview', label: '2. Project Overview', multiline: true },
  { key: 'project_objectives', label: '3. Project Objectives', multiline: true },
  { key: 'confirmed_requirements', label: '4. Confirmed Requirements', multiline: true },
  { key: 'key_features', label: '5. Key Features', multiline: true },
  { key: 'deliverables', label: '6. Deliverables', multiline: true },
  { key: 'technical_requirements', label: '7. Technical Requirements', multiline: true },
  { key: 'timeline_and_deadlines', label: '8. Timeline and Deadlines', multiline: true },
  { key: 'project_constraints', label: '9. Project Constraints', multiline: true },
  { key: 'roles_and_responsibilities', label: '10. Roles and Responsibilities', multiline: true },
  { key: 'pending_clarifications', label: '11. Pending Clarifications', multiline: true },
  { key: 'completion_criteria', label: '12. Completion Criteria', multiline: true },
];

function serializeSectionForEdit(val) {
  const safe = enforceNoGuessValue(val);
  if (Array.isArray(safe)) {
    return safe
      .map((entry) =>
        typeof entry === 'string'
          ? entry
          : entry?.requirement || entry?.title || entry?.question || JSON.stringify(entry)
      )
      .join('\n');
  }
  return String(safe);
}

export default function GeneratedBrief() {
  const { requestId } = useParams();
  const toast = useToast();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const [copied, setCopied] = useState(false);

  const [briefForm, setBriefForm] = useState({});

  const hydrateBrief = useCallback((rawData) => {
    const source = rawData?.brief || rawData || {};
    const hydrated = {};
    BRIEF_SECTIONS.forEach(({ key }) => {
      // Support common backend key aliases while preserving No-Guess Mode
      const fallbackMap = {
        project_title: source.project_title ?? source.title,
        project_overview: source.project_overview ?? source.overview ?? source.summary,
        project_objectives: source.project_objectives ?? source.objectives,
        confirmed_requirements: source.confirmed_requirements ?? source.requirements,
        key_features: source.key_features ?? source.features,
        deliverables: source.deliverables,
        technical_requirements: source.technical_requirements ?? source.tech_stack,
        timeline_and_deadlines: source.timeline_and_deadlines ?? source.timeline ?? source.deadlines,
        project_constraints: source.project_constraints ?? source.constraints,
        roles_and_responsibilities:
          source.roles_and_responsibilities ?? source.responsibilities,
        pending_clarifications:
          source.pending_clarifications ?? source.clarifications ?? source.open_questions,
        completion_criteria: source.completion_criteria ?? source.acceptance_criteria,
      };
      hydrated[key] = serializeSectionForEdit(fallbackMap[key]);
    });
    setBriefForm(hydrated);
  }, []);

  const loadBrief = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      let data;
      try {
        data = await briefService.getBrief(requestId);
      } catch (err) {
        if (err.response?.status === 404) {
          data = await briefService.generateBrief(requestId);
        } else {
          throw err;
        }
      }
      hydrateBrief(data);
    } catch (err) {
      setError(normalizeErrorMessage(err, 'Unable to load the generated project brief.'));
    } finally {
      setLoading(false);
    }
  }, [requestId, hydrateBrief]);

  useEffect(() => {
    loadBrief();
  }, [loadBrief]);

  const handleFieldChange = (key, value) => {
    setBriefForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const sanitizedPayload = {};
      BRIEF_SECTIONS.forEach(({ key }) => {
        const val = (briefForm[key] || '').trim();
        sanitizedPayload[key] = val || 'To be confirmed';
      });
      const updated = await briefService.updateBrief(requestId, sanitizedPayload);
      hydrateBrief(updated || sanitizedPayload);
      setIsEditing(false);
      setEditingField(null);
      toast.success('Project brief saved successfully.');
    } catch (err) {
      toast.error(normalizeErrorMessage(err, 'Failed to save changes to the brief.'));
    } finally {
      setSaving(false);
    }
  };

  const handleCopyBrief = async () => {
    const plainText = BRIEF_SECTIONS.map(
      ({ key, label }) => `${label}
${briefForm[key] || 'To be confirmed'}`
    ).join('\n\n');

    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      toast.success('Full project brief copied to clipboard.');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Unable to copy brief to clipboard.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return <Loading message="Preparing structured project brief..." />;
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto py-12 space-y-4">
        <div className="p-5 rounded-xl bg-status-redBg border border-status-redBorder flex items-start gap-3 text-status-redText text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Unable to Load Brief</p>
            <p className="mt-1">{error}</p>
          </div>
        </div>
        <Link to={`/projects/${requestId}/analysis`}>
          <Button variant="outline">
            <ArrowLeft className="w-4 h-4" />
            Back to Analysis
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Header & Controls */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-ivory-300 pb-6">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
            Your Project Brief
          </h1>
          <p className="mt-1 text-sm text-charcoal-700">
            Review, edit and organise your project requirements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to={`/projects/${requestId}/analysis`}>
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4" />
              Back to Analysis
            </Button>
          </Link>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setIsEditing((prev) => !prev);
              setEditingField(null);
            }}
          >
            <Edit3 className="w-4 h-4" />
            {isEditing ? 'Cancel Editing' : 'Edit Brief'}
          </Button>

          {(isEditing || editingField) && (
            <Button size="sm" onClick={handleSave} loading={saving}>
              <Save className="w-4 h-4" />
              Save Changes
            </Button>
          )}

          <Button variant="outline" size="sm" onClick={handleCopyBrief}>
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy Brief'}
          </Button>

          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="w-4 h-4" />
            Print Brief
          </Button>
        </div>
      </div>

      {/* No-Guess Mode Notice */}
      <div className="no-print p-3.5 rounded-xl bg-ivory-100 border border-ivory-300 flex items-center gap-2.5 text-xs text-charcoal-800">
        <ShieldCheck className="w-4 h-4 text-taupe-600 shrink-0" />
        <span>
          Unresolved or missing scope items remain explicitly marked as{' '}
          <strong className="font-semibold">To be confirmed</strong> until verified with the
          client.
        </span>
      </div>

      {/* Document Sheet */}
      <article className="print-container bg-ivory-50 border border-ivory-300 rounded-2xl shadow-soft p-6 sm:p-10 lg:p-12 space-y-8">
        <div className="border-b border-ivory-300 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-taupe-600">
              Official Project Specification
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-charcoal-900">
              {briefForm.project_title || `Project Brief #${requestId}`}
            </h2>
          </div>
          <span className="text-xs text-charcoal-700">Reference ID: #{requestId}</span>
        </div>

        <div className="divide-y divide-ivory-300/80">
          {BRIEF_SECTIONS.map(({ key, label, multiline }) => {
            const value = briefForm[key] || 'To be confirmed';
            const isTbc = value.trim().toLowerCase() === 'to be confirmed';
            const fieldEditable = isEditing || editingField === key;

            return (
              <section key={key} className="py-6 first:pt-2 last:pb-2 space-y-2.5 group">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-charcoal-800">
                    {label}
                  </h3>
                  {!isEditing && (
                    <button
                      type="button"
                      onClick={() =>
                        setEditingField((prev) => (prev === key ? null : key))
                      }
                      className="no-print opacity-0 group-hover:opacity-100 focus:opacity-100 text-xs text-taupe-700 hover:text-charcoal-900 inline-flex items-center gap-1 transition-opacity"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>{fieldEditable ? 'Done' : 'Edit section'}</span>
                    </button>
                  )}
                </div>

                {fieldEditable ? (
                  multiline ? (
                    <textarea
                      rows={4}
                      value={briefForm[key] || ''}
                      onChange={(e) => handleFieldChange(key, e.target.value)}
                      placeholder="To be confirmed"
                      className="w-full p-3 rounded-lg bg-ivory-100 border border-ivory-300 text-sm text-charcoal-900 leading-relaxed focus:outline-none focus:border-taupe-500 focus:ring-2 focus:ring-taupe-500/20"
                    />
                  ) : (
                    <input
                      type="text"
                      value={briefForm[key] || ''}
                      onChange={(e) => handleFieldChange(key, e.target.value)}
                      placeholder="To be confirmed"
                      className="w-full px-3 py-2 rounded-lg bg-ivory-100 border border-ivory-300 text-sm text-charcoal-900 focus:outline-none focus:border-taupe-500 focus:ring-2 focus:ring-taupe-500/20"
                    />
                  )
                ) : isTbc ? (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-status-amberBg text-status-amberText border border-status-amberBorder">
                    To be confirmed
                  </span>
                ) : (
                  <div className="text-sm text-charcoal-800 whitespace-pre-wrap leading-relaxed">
                    {value}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </article>
    </div>
  );
}
