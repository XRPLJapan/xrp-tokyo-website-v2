import type { Speaker } from "@/config/speakers";
import type { Locale } from "@/lib/constants";
import { pickLocalizedString } from "@/lib/i18n-fields";

export type SpeakerDisplayFields = {
  name: string;
  role: string;
  company: string;
  bio: string;
};

/** Locale-aware speaker label fields (name / role / company / bio) */
export function getSpeakerDisplayFields(
  speaker: Speaker,
  locale: string,
): SpeakerDisplayFields {
  const name = pickLocalizedString(locale, speaker.name, speaker.nameJa);
  const role = pickLocalizedString(locale, speaker.role, speaker.roleJa);
  const company = pickLocalizedString(locale, speaker.company, speaker.companyJa);
  const bio =
    locale === "en" && speaker.bio_en ? speaker.bio_en : speaker.bio;
  return { name, role, company, bio };
}

export type AgendaSpeakerProfile = {
  name: string;
  role: string;
  company: string;
  image?: string;
};

/** Build name → profile map from site speakers + agenda-only overrides */
export function buildSpeakerProfileMap(
  speakers: Speaker[],
  locale: Locale,
  overrides: Record<string, AgendaSpeakerProfile> = {},
): Map<string, AgendaSpeakerProfile> {
  const map = new Map<string, AgendaSpeakerProfile>();

  for (const speaker of speakers) {
    const { name, role, company } = getSpeakerDisplayFields(speaker, locale);
    map.set(speaker.name, {
      name,
      role,
      company,
      image: speaker.image,
    });
  }

  for (const [name, profile] of Object.entries(overrides)) {
    map.set(name, profile);
  }

  return map;
}
