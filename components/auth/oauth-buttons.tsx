import { signInWithGitHub, signInWithGoogle } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { GitHubIcon, GoogleIcon } from "@/components/icons";

export function OAuthButtons() {
  return (
    <div className="flex flex-col gap-3">
      <form action={signInWithGitHub}>
        <Button type="submit" variant="outline" className="w-full h-10">
          <GitHubIcon className="size-4" />
          Continue with GitHub
        </Button>
      </form>
      <form action={signInWithGoogle}>
        <Button type="submit" variant="outline" className="w-full h-10">
          <GoogleIcon className="size-4" />
          Continue with Google
        </Button>
      </form>
    </div>
  );
}
