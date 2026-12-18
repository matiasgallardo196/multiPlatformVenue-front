"use client";

import { useState } from "react";
import { FileDown, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { ApiError, downloadBanNotice } from "@/lib/api";

interface BanNoticeDownloadButtonProps {
  banId: string;
  noticeFileId?: string | null;
  className?: string;
}

export function BanNoticeDownloadButton({ banId, noticeFileId, className }: BanNoticeDownloadButtonProps) {
  const [downloading, setDownloading] = useState(false);
  const { toast } = useToast();

  if (!noticeFileId) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          {/* span para que el tooltip funcione con el botón deshabilitado */}
          <span tabIndex={0} className={className}>
            <Button size="sm" variant="outline" disabled className="h-7 px-2">
              <FileDown className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:ml-1">Notice</span>
            </Button>
          </span>
        </TooltipTrigger>
        <TooltipContent>No barring notice available for this ban yet</TooltipContent>
      </Tooltip>
    );
  }

  const handleClick = async () => {
    setDownloading(true);
    try {
      await downloadBanNotice(banId);
    } catch (e: unknown) {
      const description =
        e instanceof ApiError && e.status === 404
          ? "This ban has no barring notice yet."
          : "Could not download the barring notice. Please try again.";
      toast({ title: "Download failed", description, variant: "destructive" });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Button
      size="sm"
      variant="outline"
      className={`h-7 px-2 cursor-pointer ${className ?? ""}`}
      onClick={handleClick}
      disabled={downloading}
      aria-label="Download barring notice"
    >
      {downloading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <FileDown className="h-3.5 w-3.5" />}
      <span className="sr-only sm:not-sr-only sm:ml-1">Notice</span>
    </Button>
  );
}
