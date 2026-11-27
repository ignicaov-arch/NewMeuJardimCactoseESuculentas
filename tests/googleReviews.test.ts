import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  AVATAR_PALETTE,
  buildSeamlessTrackItems,
  filterVerifiedFiveStarReviews,
  getAuthorInitial,
  getAvatarColor,
  splitDualMarqueeRows
} from '../src/domain/googleReviews';
import { GOOGLE_REVIEWS } from '../src/data/socialProof';
// @ts-expect-error Modulo Node.js .mjs testado diretamente em runtime pelo Vitest
import { selectLatestFiveStarWindow, verifyExactBusinessMatch } from '../scripts/sync_google_reviews.mjs';

describe('Google Reviews 5 estrelas (Gaveta 2 e Sync 50 -> 20)', () => {
  it('filtra apenas avaliacoes 5 estrelas com texto nao vazio ate displayLimit 20', () => {
    const sample = [
      { authorName: 'A', rating: 5, text: 'Excelente atendimento!', relativeTime: 'um mes atras' },
      { authorName: 'B', rating: 4, text: 'Bom local.', relativeTime: 'dois meses atras' },
      { authorName: 'C', rating: 5, text: '   ', relativeTime: 'tres meses atras' }
    ];
    const filtered = filterVerifiedFiveStarReviews(sample, 20);
    expect(filtered).toHaveLength(1);
    expect(filtered[0].authorName).toBe('A');
  });

  it('divide os 11 depoimentos reais em duas fileiras equilibradas e simetricas para loop -50%', () => {
    const verified = filterVerifiedFiveStarReviews(GOOGLE_REVIEWS, 20);
    expect(verified).toHaveLength(11);

    const { row1, row2 } = splitDualMarqueeRows(verified);
    expect(row1).toHaveLength(6);
    expect(row2).toHaveLength(5);

    const track = buildSeamlessTrackItems(row1, 8);
    expect(track.length % 2).toBe(0);
    expect(track.length / 2).toBeGreaterThanOrEqual(8);
    const half = track.length / 2;
    for (let i = 0; i < half; i += 1) {
      expect(track[i].isClone).toBe(false);
      expect(track[i + half].isClone).toBe(true);
      expect(track[i + half].item.authorName).toBe(track[i].item.authorName);
    }
  });

  it('fornece iniciais e cores WCAG AA/AAA da paleta do viveiro', () => {
    expect(getAuthorInitial('  sergio paoliello')).toBe('S');
    expect(getAuthorInitial('')).toBe('A');
    expect(AVATAR_PALETTE).toContain(getAvatarColor(-3));
  });

  it('valida match exato do Meu Jardim e janela deslizante 50 -> 20 no sync script', () => {
    const matched = verifyExactBusinessMatch(
      {
        displayName: { text: 'Meu Jardim - Cactos e Suculentas' },
        formattedAddress: 'R. José de Castro Teixeira, 194 - Santa Eugênia II, Lagoa da Prata - MG',
        nationalPhoneNumber: '(37) 99946-8761'
      },
      {
        nameToken: 'Meu Jardim',
        city: 'Lagoa da Prata',
        phoneDigits: '5537999468761'
      }
    );
    expect(matched).toBe(true);

    const { recentPool, fiveStarLatest } = selectLatestFiveStarWindow(
      [
        {
          reviewId: 'r-new',
          authorName: 'Novo Cliente',
          rating: 5,
          text: 'Estufa linda demais.',
          publishTime: '2026-11-26T10:00:00Z'
        },
        {
          reviewId: 'r-4star',
          authorName: 'Quatro Estrelas',
          rating: 4,
          text: 'Quatro estrelas nao entra na vitrine.',
          publishTime: '2026-11-26T11:00:00Z'
        }
      ],
      GOOGLE_REVIEWS,
      { fetchLimit: 50, displayLimit: 20 }
    );

    expect(recentPool.length).toBeLessThanOrEqual(50);
    expect(fiveStarLatest[0].authorName).toBe('Novo Cliente');
    expect(
      fiveStarLatest.every(
        (item: { rating: number; text: string }) => item.rating === 5 && item.text.length > 0
      )
    ).toBe(true);
  });

  it('mantem seed estatica public/data/google-reviews.json verificada e integra', () => {
    const raw = fs.readFileSync(path.resolve('public/data/google-reviews.json'), 'utf8');
    const json = JSON.parse(raw);
    expect(json.verified).toBe(true);
    expect(json.dataId).toBe('0x94b3799026e64e77:0xd03471163b1eb199');
    expect(json.fetchLimit).toBe(50);
    expect(json.displayLimit).toBe(20);
    expect(json.reviews).toHaveLength(11);
    expect(json.reviews.every((r: { rating: number; text: string }) => r.rating === 5 && r.text.trim().length > 0)).toBe(true);
  });
});
