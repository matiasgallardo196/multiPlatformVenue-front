"use client";

import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface UserPhoneDialogProps {
  user: { id: string; userName: string; phone?: string | null; telegramLinked?: boolean } | null;
  onClose: () => void;
}

export function UserPhoneDialog({ user, onClose }: UserPhoneDialogProps) {
  const queryClient = useQueryClient();
  const [phone, setPhone] = useState("");

  useEffect(() => {
    setPhone(user?.phone ?? "");
  }, [user]);

  const mutation = useMutation({
    mutationFn: (value: string | null) =>
      api.patch(`/users/${user!.id}/phone`, { phone: value }),
    onSuccess: (_, value) => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success(value ? "Phone saved" : "Phone removed");
      onClose();
    },
    onError: (error: any) => {
      toast.error(error?.message || "Failed to save phone");
    },
  });

  return (
    <Dialog open={!!user} onOpenChange={(open) => !open && !mutation.isPending && onClose()}>
      <DialogContent className="max-w-[calc(100%-2rem)] sm:max-w-md">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            mutation.mutate(phone.trim());
          }}
        >
          <DialogHeader>
            <DialogTitle>Telegram phone</DialogTitle>
            <DialogDescription className="break-words">
              Allows <strong>{user?.userName}</strong> to use the Telegram bot with their own
              permissions.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="user-phone">Phone</Label>
            <Input
              id="user-phone"
              type="tel"
              placeholder="+61 412 345 678"
              maxLength={32}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              It must be the number of their Telegram account, with country code.
              {user?.telegramLinked &&
                " Changing or removing it disconnects the linked Telegram account."}
            </p>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            {user?.phone && (
              <Button
                type="button"
                variant="outline"
                className="text-destructive hover:text-destructive"
                disabled={mutation.isPending}
                onClick={() => mutation.mutate(null)}
              >
                Remove
              </Button>
            )}
            <Button type="submit" disabled={mutation.isPending || !phone.trim()}>
              {mutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
