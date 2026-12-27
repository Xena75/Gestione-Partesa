'use client';

import { useEffect } from 'react';
import { useToast } from '@/components/ui/Toast';
import { CONSULTATION_ONLY_CODE, CONSULTATION_ONLY_MESSAGE } from '@/lib/consultation-mode';

export default function ConsultationWriteGuard() {
  const { warning } = useToast();

  useEffect(() => {
    const originalFetch = window.fetch.bind(window);

    window.fetch = async (...args: Parameters<typeof fetch>) => {
      const response = await originalFetch(...args);

      if (response.status === 403) {
        try {
          const data = await response.clone().json();
          if (data?.code === CONSULTATION_ONLY_CODE) {
            warning(data.message || data.error || CONSULTATION_ONLY_MESSAGE);
          }
        } catch {
          // La risposta non è JSON: lascia gestire il chiamante.
        }
      }

      return response;
    };

    return () => {
      window.fetch = originalFetch;
    };
  }, [warning]);

  return null;
}
