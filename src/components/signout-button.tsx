"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, LoaderCircle } from "lucide-react";
import { Button } from "@heroui/react";
import { toast } from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function signOut() {
    if (pending) return;
    setPending(true);
    try {
      const { error } = await authClient.signOut();
      if (error) {
        toast.error("We couldn't sign you out. Please try again.");
        setPending(false);
        return;
      }
      toast.success("You’re signed out.");
      router.replace("/");
      router.refresh();
    } catch {
      toast.error("We couldn't sign you out. Check your connection and try again.");
      setPending(false);
    }
  }

  return <Button variant="outline" isDisabled={pending} onPress={signOut} className="signout-button">{pending ? <LoaderCircle className="spin" size={16} /> : <LogOut size={16} />} Sign out</Button>;
}
