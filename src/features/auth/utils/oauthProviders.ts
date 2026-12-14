import type { OAuthProviderIconSpec } from '../../../types/auth';

export const DEFAULT_OAUTH_PROVIDER_ICONS = {
  apple: { name: 'apple', provider: 'FontAwesome' },
  azure: { name: 'microsoft', provider: 'FontAwesome5', variant: 'brand' },
  bitbucket: { name: 'bitbucket', provider: 'FontAwesome' },
  discord: { name: 'discord', provider: 'FontAwesome5', variant: 'brand' },
  facebook: { name: 'facebook', provider: 'FontAwesome' },
  figma: { name: 'figma', provider: 'FontAwesome5', variant: 'brand' },
  github: { name: 'github', provider: 'FontAwesome' },
  gitlab: { name: 'gitlab', provider: 'FontAwesome5', variant: 'brand' },
  google: { name: 'google', provider: 'FontAwesome' },
  linkedin: { name: 'linkedin', provider: 'FontAwesome' },
  microsoft: { name: 'microsoft', provider: 'FontAwesome5', variant: 'brand' },
  slack: { name: 'slack', provider: 'FontAwesome5', variant: 'brand' },
  spotify: { name: 'spotify', provider: 'FontAwesome' },
  twitch: { name: 'twitch', provider: 'FontAwesome5', variant: 'brand' },
  twitter: { name: 'twitter', provider: 'FontAwesome' },
  x: { name: 'x-twitter', provider: 'FontAwesome6', variant: 'brand' },
  zoom: { name: 'video', provider: 'FontAwesome5', variant: 'solid' },
} as const satisfies Record<string, OAuthProviderIconSpec>;

const DEFAULT_OAUTH_PROVIDER_LABELS = {
  apple: 'Apple',
  azure: 'Microsoft',
  bitbucket: 'Bitbucket',
  discord: 'Discord',
  facebook: 'Facebook',
  figma: 'Figma',
  github: 'GitHub',
  gitlab: 'GitLab',
  google: 'Google',
  kakao: 'Kakao',
  keycloak: 'Keycloak',
  linkedin: 'LinkedIn',
  microsoft: 'Microsoft',
  notion: 'Notion',
  slack: 'Slack',
  spotify: 'Spotify',
  twitch: 'Twitch',
  twitter: 'Twitter',
  workos: 'WorkOS',
  x: 'X',
  zoom: 'Zoom',
} as const satisfies Record<string, string>;

const oauthProviderIcons = new Map<string, OAuthProviderIconSpec>(
  Object.entries(DEFAULT_OAUTH_PROVIDER_ICONS),
);
const oauthProviderLabels = new Map<string, string>(Object.entries(DEFAULT_OAUTH_PROVIDER_LABELS));

export function resolveOAuthProviderIcon(providerId: string): OAuthProviderIconSpec | undefined {
  return oauthProviderIcons.get(normalizeOAuthProviderId(providerId));
}

export function resolveOAuthProviderLabel(providerId: string): string {
  const normalizedProviderId = normalizeOAuthProviderId(providerId);
  const knownLabel = oauthProviderLabels.get(normalizedProviderId);

  return knownLabel ?? titleCaseProviderId(normalizedProviderId);
}

function normalizeOAuthProviderId(providerId: string): string {
  return providerId.trim().toLowerCase();
}

function titleCaseProviderId(providerId: string): string {
  const words = providerId
    .split(/[-_\s]+/u)
    .map((word) => word.trim())
    .filter((word) => word.length > 0);

  if (words.length === 0) {
    return 'Provider';
  }

  return words.map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`).join(' ');
}
