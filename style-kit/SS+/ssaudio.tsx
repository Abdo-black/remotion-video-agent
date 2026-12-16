/**
 * SS+ — ssaudio.tsx
 *
 * الصوت في SS+ بدون تعليق صوتي:
 *   • MusicBed : موسيقى محلية (assets/music) بيد — fade in/out + loop.
 *   • SfxTrack : جدول مؤثرات (assets/sfx) — واحد لكل حدث.
 *
 * بيتطلب @remotion/media (موجود في مشاريع المونتاج) + ملفات assets المنسوخة
 * إلى public/music و public/sfx.
 *
 * ملاحظة: القيم هنا linear volume — التطبيع للـ LUFS بيتم بـ
 * remotion/scripts/normalize-audio.mjs (شوف SS+/recipe.md § الصوت).
 */

import React from "react";
import { Audio } from "@remotion/media";
import { Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { SS, type SSMode, type SsfxName } from "./tokens";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const SS_MUSIC: Record<SSMode | "neutral", string> = SS.audio.musicByMode;

export const MusicBed: React.FC<{
  /** افتراضي: حسب الوضع — stage = A-piano · world = C-uplift */
  mode?: SSMode | "neutral";
  src?: string;
  volume?: number;
  fadeIn?: number;
  fadeOut?: number;
  loop?: boolean;
}> = ({ mode = "stage", src, volume = 1, fadeIn = SS.audio.fadeIn, fadeOut = SS.audio.fadeOut, loop = true }) => {
  const { durationInFrames } = useVideoConfig();
  const file = src ?? SS_MUSIC[mode];

  return (
    <Audio
      src={staticFile(file)}
      loop={loop}
      volume={(f) => {
        const fin = fadeIn > 0 ? interpolate(f, [0, fadeIn], [0, 1], CLAMP) : 1;
        const fout =
          fadeOut > 0 ? interpolate(f, [Math.max(0, durationInFrames - fadeOut), Math.max(1, durationInFrames - 1)], [1, 0], CLAMP) : 1;
        return volume * Math.max(0, Math.min(fin, fout));
      }}
    />
  );
};

export type SfxCue = {
  /** فريم البداية (من أول الكومبوزيشن) */
  at: number;
  sfx: SsfxName;
  /** افتراضي: SS.audio.sfx[sfx].volume */
  volume?: number;
};

/** جدول المؤثرات — واحد لكل حدث (شوف SS.audio.sfxRules) */
export const SfxTrack: React.FC<{ cues: SfxCue[] }> = ({ cues }) => (
  <>
    {cues.map((cue, i) => (
      <Sequence key={`${cue.sfx}-${cue.at}-${i}`} from={Math.max(0, Math.round(cue.at))} layout="none">
        <Audio src={staticFile(SS.audio.sfx[cue.sfx].file)} volume={cue.volume ?? SS.audio.sfx[cue.sfx].volume} />
      </Sequence>
    ))}
  </>
);

/** مساعد: توليد نبضات متساوية (للعدّادات/المعركة) */
export const cueEvery = (from: number, step: number, count: number, sfx: SsfxName, volume?: number): SfxCue[] =>
  Array.from({ length: count }, (_, i) => ({ at: from + i * step, sfx, volume }));
