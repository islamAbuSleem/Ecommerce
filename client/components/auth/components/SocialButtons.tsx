import { SocialButton } from "./SocialButton";
import { GitHubIcon } from "./GitHubIcon";
import { GoogleIcon } from "./GoogleIcon";

const PROVIDERS = [
  { id: "google", label: "Continue with Google", Icon: GoogleIcon },
  { id: "github", label: "Continue with GitHub", Icon: GitHubIcon },
] as const;

export function SocialButtons({ apiUrl }: { apiUrl: string }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {PROVIDERS.map(({ id, label, Icon }) => (
        <SocialButton
          key={id}
          aria-label={label}
          onClick={() => {
            // The OAuth start route is served by the API origin, not a Next.js route.
            // eslint-disable-next-line @next/next/no-location-assign-relative-destination
            window.location.href = `${apiUrl}/auth/${id}`;
          }}
        >
          <Icon />
          <span>{label}</span>
        </SocialButton>
      ))}
    </div>
  );
}
