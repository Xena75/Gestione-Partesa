export const CONSULTATION_ONLY = true;

export const CONSULTATION_ONLY_MESSAGE =
  'Questa applicazione è disponibile solo per consultazione. Per le attività operative utilizza Futura ONE.';

export const CONSULTATION_ONLY_CODE = 'CONSULTATION_ONLY';

const ALLOWED_WRITE_PATHS = new Set([
  '/api/auth/login',
  '/api/auth/logout',
  '/api/auth/clear-all-sessions',
  '/api/auth/force-logout',
  '/api/autisti/login',
  '/api/autisti/logout',
  '/api/terzisti/export',
  '/api/gestione/export',
  '/api/viaggi/images/batch',
]);

export function isConsultationOnlyEnabled(): boolean {
  return CONSULTATION_ONLY;
}

export function isConsultationWriteAllowed(pathname: string, method: string): boolean {
  const normalizedMethod = method.toUpperCase();
  if (normalizedMethod === 'GET' || normalizedMethod === 'HEAD' || normalizedMethod === 'OPTIONS') {
    return true;
  }

  if (normalizedMethod !== 'POST') {
    return false;
  }

  return ALLOWED_WRITE_PATHS.has(pathname);
}

export function consultationBlockedPayload() {
  return {
    success: false,
    error: CONSULTATION_ONLY_MESSAGE,
    message: CONSULTATION_ONLY_MESSAGE,
    code: CONSULTATION_ONLY_CODE,
  };
}
