import { signInWithGitHub, signInWithGoogle } from "@/lib/actions/auth";
import { OAuthSubmitButton } from "@/components/auth/oauth-submit-button";
import { GitHubIcon, GoogleIcon } from "@/components/icons";

export function OAuthButtons() {
  return (
    <div className="flex flex-col gap-3">
      <form action={signInWithGitHub}>
        <OAuthSubmitButton
          icon={<GitHubIcon className="size-4" />}
          label="Continue with GitHub"
        />
      </form>
      <form action={signInWithGoogle}>
        <OAuthSubmitButton
          icon={<GoogleIcon className="size-4" />}
          label="Continue with Google"
        />
      </form>
    </div>
  );
}
