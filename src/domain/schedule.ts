export interface StoreStatus {
  readonly isOpen: boolean;
  readonly label: string;
  readonly detail: string;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6
};

/** Calcula se a loja em Santa Eugênia II (America/Sao_Paulo) está aberta agora. */
export function getStoreStatus(now: Date = new Date()): StoreStatus {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(now);

  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value || 'Mon';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value || '10');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value || '0');
  const dayIndex = WEEKDAY_MAP[weekdayStr] ?? 1;
  const totalMinutes = hour * 60 + minute;

  if (dayIndex >= 1 && dayIndex <= 5) {
    if (totalMinutes >= 9 * 60 && totalMinutes < 18 * 60 + 30) {
      return {
        isOpen: true,
        label: 'Aberto agora',
        detail: 'Fecha às 18h30 · Santa Eugênia II'
      };
    }
    return {
      isOpen: false,
      label: 'Fechado agora',
      detail: totalMinutes < 9 * 60 ? 'Abre hoje às 09h' : 'Abre no próximo dia útil às 09h'
    };
  }

  if (dayIndex === 6) {
    if (totalMinutes >= 9 * 60 && totalMinutes < 18 * 60) {
      return {
        isOpen: true,
        label: 'Aberto agora',
        detail: 'Sábado até 18h · Santa Eugênia II'
      };
    }
    return {
      isOpen: false,
      label: 'Fechado agora',
      detail: totalMinutes < 9 * 60 ? 'Abre hoje às 09h' : 'Abre segunda às 09h'
    };
  }

  return {
    isOpen: false,
    label: 'Domingo · WhatsApp',
    detail: 'Loja abre segunda às 09h'
  };
}
