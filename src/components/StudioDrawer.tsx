import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import {
  INQUIRY_SCOPES,
  PROJECT_DISCIPLINES,
  STUDIO_CAPABILITIES,
  STUDIO_PROJECTS,
  type PanelSection,
  type ProjectDiscipline,
} from '../data/studioData';
import {
  filterProjectsByDiscipline,
  validateInquiryDraft,
  type InquiryDraft,
} from '../utils/studioLogic';

interface StudioDrawerProps {
  activePanel: PanelSection;
  onClose: () => void;
  onSwitchPanel: (panel: Exclude<PanelSection, null>) => void;
}

const INITIAL_DRAFT: InquiryDraft = {
  name: '',
  email: '',
  scope: INQUIRY_SCOPES[0],
  message: '',
};

export function StudioDrawer({
  activePanel,
  onClose,
  onSwitchPanel,
}: StudioDrawerProps) {
  const [selectedDiscipline, setSelectedDiscipline] =
    useState<ProjectDiscipline>('All');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    STUDIO_PROJECTS[0].id,
  );
  const [draft, setDraft] = useState<InquiryDraft>(INITIAL_DRAFT);
  const [errors, setErrors] = useState<
    Partial<Record<keyof InquiryDraft, string>>
  >({});
  const [submittedInquiry, setSubmittedInquiry] =
    useState<InquiryDraft | null>(null);

  useEffect(() => {
    if (!activePanel) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePanel, onClose]);

  if (!activePanel) {
    return null;
  }

  const filteredProjects = filterProjectsByDiscipline(
    STUDIO_PROJECTS,
    selectedDiscipline,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateInquiryDraft(draft);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedInquiry({ ...draft });
    setDraft(INITIAL_DRAFT);
  };

  const panelTitle =
    activePanel === 'projects'
      ? 'Selected Work'
      : activePanel === 'studio'
        ? 'The Studio'
        : 'Start a Conversation';

  const panelKicker =
    activePanel === 'projects'
      ? 'Foldcraft Archive'
      : activePanel === 'studio'
        ? 'Brand & Visual Storytelling'
        : 'Reach Us';

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-drawer-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex h-full w-full max-w-xl flex-col border-l border-white/10 bg-[#080808] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs text-white/60">{panelKicker}</p>
            <h2
              id="studio-drawer-title"
              className="mt-0.5 text-xl font-medium tracking-tight text-white"
            >
              {panelTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-white/80 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          {activePanel === 'projects' && (
            <div className="space-y-6">
              <div
                role="group"
                aria-label="Filter projects by discipline"
                className="flex flex-wrap items-center gap-1.5 rounded-lg bg-white/5 p-1"
              >
                {PROJECT_DISCIPLINES.map((discipline) => {
                  const active = selectedDiscipline === discipline;
                  return (
                    <button
                      key={discipline}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedDiscipline(discipline)}
                      className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-white text-black'
                          : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {discipline}
                    </button>
                  );
                })}
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {filteredProjects.map((project) => {
                  const isExpanded = expandedProjectId === project.id;
                  return (
                    <article key={project.id} className="py-5">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedProjectId(isExpanded ? null : project.id)
                        }
                        className="flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                      >
                        <div>
                          <div className="flex items-center gap-2 text-xs text-white/55">
                            <span>{project.discipline}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.client}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{project.year}</span>
                          </div>
                          <h3 className="mt-1.5 text-lg font-medium tracking-tight text-white">
                            {project.title}
                          </h3>
                        </div>
                        <span className="mt-1 shrink-0 text-xs text-white/50">
                          {isExpanded ? 'Hide' : 'Details'}
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="mt-3 space-y-3 text-sm leading-relaxed text-white/70">
                          <p>{project.summary}</p>
                          <p className="text-xs text-white/50">
                            {project.deliverables}
                          </p>
                          <p className="text-xs font-medium text-white/90">
                            Outcome: {project.outcome}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-4 pt-2">
                <p className="text-xs text-white/55">
                  Have a launch or rebrand on the horizon?
                </p>
                <button
                  type="button"
                  onClick={() => onSwitchPanel('contact')}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-white px-4 py-2 text-xs font-medium text-black transition-transform hover:scale-105"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {activePanel === 'studio' && (
            <div className="space-y-8">
              <p className="text-base leading-relaxed text-white/75">
                Foldcraft is an independent design and motion studio partnering
                with founders and creative directors to shape distinctive visual
                identities, kinetic brand systems, and flagship web experiences.
              </p>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {STUDIO_CAPABILITIES.map((capability) => (
                  <div key={capability.index} className="py-5">
                    <h3 className="text-base font-medium text-white">
                      <span className="mr-2 tabular-nums text-white/45">
                        {capability.index}.
                      </span>
                      {capability.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      {capability.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-xs text-white/55">
                  Zurich · New York · Booking Q2 2027
                </div>
                <button
                  type="button"
                  onClick={() => onSwitchPanel('projects')}
                  className="inline-flex w-fit shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-105"
                >
                  <span>Explore Work</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {activePanel === 'contact' && (
            <div className="space-y-6">
              {submittedInquiry ? (
                <div className="space-y-5 rounded-xl border border-white/15 bg-white/[0.03] p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black">
                    <Check size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white">
                      Inquiry received
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      Thank you, {submittedInquiry.name}. We&apos;ve logged your{' '}
                      {submittedInquiry.scope.toLowerCase()} brief and will reply
                      to <span className="text-white">{submittedInquiry.email}</span>{' '}
                      within one business day.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedInquiry(null)}
                    className="cursor-pointer rounded-lg border border-white/20 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/40"
                  >
                    Send another brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <p className="text-sm leading-relaxed text-white/65">
                    Share your timeline and visual ambitions. We respond directly
                    from studio principals.
                  </p>

                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="mb-1.5 block text-xs font-medium text-white/80"
                    >
                      Your name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={draft.name}
                      onChange={(event) => {
                        setDraft((prev) => ({ ...prev, name: event.target.value }));
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Elena Vance"
                      className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="mb-1.5 block text-xs font-medium text-white/80"
                    >
                      Work email
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={draft.email}
                      onChange={(event) => {
                        setDraft((prev) => ({
                          ...prev,
                          email: event.target.value,
                        }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="elena@company.com"
                      className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="mb-1.5 block text-xs font-medium text-white/80">
                      Project scope
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {INQUIRY_SCOPES.map((scope) => {
                        const selected = draft.scope === scope;
                        return (
                          <button
                            key={scope}
                            type="button"
                            aria-pressed={selected}
                            onClick={() =>
                              setDraft((prev) => ({ ...prev, scope }))
                            }
                            className={`cursor-pointer rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                              selected
                                ? 'border-white bg-white text-black'
                                : 'border-white/15 bg-white/[0.03] text-white/75 hover:border-white/30 hover:text-white'
                            }`}
                          >
                            {scope}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="mb-1.5 block text-xs font-medium text-white/80"
                    >
                      Project brief
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={draft.message}
                      onChange={(event) => {
                        setDraft((prev) => ({
                          ...prev,
                          message: event.target.value,
                        }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="Tell us about what you are shaping, your launch window, and goals."
                      className="w-full resize-none rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-black transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <span>Send Inquiry</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
