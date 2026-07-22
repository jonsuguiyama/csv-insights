"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import { Loading03Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";

export function OAuthSubmitButton({
  icon,
  label,
}: {
  icon: ReactNode;
  label: string;
}) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="outline"
      className="h-10 w-full"
      disabled={pending}
    >
      {pending ? (
        <HugeiconsIcon icon={Loading03Icon} className="size-4 animate-spin" />
      ) : (
        icon
      )}
      {pending ? "Redirecting…" : label}
    </Button>
  );
}
