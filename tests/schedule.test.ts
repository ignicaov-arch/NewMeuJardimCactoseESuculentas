import { describe, expect, it } from 'vitest';
import { getStoreStatus } from '../src/domain/schedule';

describe('store schedule status (America/Sao_Paulo)', () => {
  it('indica loja aberta durante segunda a sexta entre 09:00 e 18:29', () => {
    const tuesdayMorning = new Date('2026-11-24T13:30:00Z'); // 10:30 BRT
    const status = getStoreStatus(tuesdayMorning);
    expect(status.isOpen).toBe(true);
    expect(status.label).toBe('Aberto agora');
    expect(status.detail).toContain('18h30');
  });

  it('indica fechado apos 18:30 em dia util e antes das 09:00', () => {
    const lateNight = new Date('2026-11-24T22:00:00Z'); // 19:00 BRT
    expect(getStoreStatus(lateNight).isOpen).toBe(false);
    expect(getStoreStatus(lateNight).detail).toContain('próximo dia útil');

    const earlyMorning = new Date('2026-11-24T11:00:00Z'); // 08:00 BRT
    expect(getStoreStatus(earlyMorning).isOpen).toBe(false);
    expect(getStoreStatus(earlyMorning).detail).toContain('hoje');
  });

  it('trata corretamente sabado antes das 09h, aberto ate 18:00, fechado apos 18h e domingo', () => {
    const saturdayEarly = new Date('2026-11-28T11:00:00Z'); // 08:00 BRT Sab
    expect(getStoreStatus(saturdayEarly).isOpen).toBe(false);
    expect(getStoreStatus(saturdayEarly).detail).toContain('hoje');

    const saturdayOpen = new Date('2026-11-28T17:00:00Z'); // 14:00 BRT Sab
    expect(getStoreStatus(saturdayOpen).isOpen).toBe(true);

    const saturdayClosed = new Date('2026-11-28T21:30:00Z'); // 18:30 BRT Sab
    expect(getStoreStatus(saturdayClosed).isOpen).toBe(false);
    expect(getStoreStatus(saturdayClosed).detail).toContain('segunda');

    const sunday = new Date('2026-11-29T14:00:00Z'); // 11:00 BRT Dom
    const sunStatus = getStoreStatus(sunday);
    expect(sunStatus.isOpen).toBe(false);
    expect(sunStatus.label).toContain('Domingo');
    expect(getStoreStatus().label.length).toBeGreaterThan(3);
  });
});
