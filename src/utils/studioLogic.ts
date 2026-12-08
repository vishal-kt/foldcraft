import type {
  NavItemId,
  PanelSection,
  ProjectDiscipline,
  StudioProject,
} from '../data/studioData';

export interface InquiryDraft {
  name: string;
  email: string;
  scope: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryDraft, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function filterProjectsByDiscipline(
  projects: readonly StudioProject[],
  discipline: ProjectDiscipline,
): StudioProject[] {
  if (discipline === 'All') {
    return [...projects];
  }
  return projects.filter((project) => project.discipline === discipline);
}

export function resolveNavigationPanel(navId: NavItemId): PanelSection {
  if (navId === 'home') {
    return null;
  }
  return navId;
}

export function validateInquiryDraft(
  draft: InquiryDraft,
): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryDraft, string>> = {};

  if (draft.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(draft.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (draft.scope.trim().length === 0) {
    errors.scope = 'Please choose a project scope.';
  }

  if (draft.message.trim().length < 10) {
    errors.message = 'Tell us a bit about your project (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
