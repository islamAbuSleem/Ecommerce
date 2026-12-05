import { ConfigService } from '@nestjs/config';

export type OAuthProvider = 'google' | 'github';

export function oauthCallbackUrl(
  config: ConfigService,
  provider: OAuthProvider,
): string {
  const apiUrl = config.get<string>('API_URL')?.trim();
  if (!apiUrl) {
    throw new Error(
      'API_URL is required to build OAuth callback URLs. Set it to the public base URL of this API.',
    );
  }

  let protocol: string;
  try {
    protocol = new URL(apiUrl).protocol;
  } catch {
    throw new Error('API_URL must be an absolute http(s) URL.');
  }
  if (protocol !== 'http:' && protocol !== 'https:') {
    throw new Error('API_URL must be an absolute http(s) URL.');
  }

  const base = apiUrl.replace(/\/+$/, '');
  return `${base}/auth/${provider}/callback`;
}
