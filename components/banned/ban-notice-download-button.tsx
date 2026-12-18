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
  /** "compact" para listas; "default" para encabezados de página */
  variant?: "compact" | "default";
}

export function BanNoticeDownloadButton({
  banId,
  noticeFileId,
  className,
  variant = "compact",
}: BanNoticeDownloadButtonProps) {
  const compact = variant === "compact";
  const label = compact ? "Notice" : "Download barring notice";
  const buttonSize = compact ? "sm" : "default";
  const buttonClass = compact ? "h-7 px-2" : "";
  const iconClass = compact ? "h-3.5 w-3.5" : "h-4 w-4";
  const [downloading, setDownloading] = useState(false);
  const { toast } = useToast();

  if (!noticeFileId) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          {/* span para que el tooltip funcione con el botón deshabilitado */}
          <span tabIndex={0} className={className}>
            <Button size={buttonSize} variant="outline" disabled className={buttonClass}>
              <FileDown className={iconClass} />
              <span className="sr-only sm:not-sr-only sm:ml-1">{label}</span>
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
      size={buttonSize}
      variant="outline"
      className={`${buttonClass} cursor-pointer ${className ?? ""}`}
      onClick={handleClick}
      disabled={downloading}
      aria-label="Download barring notice"
    >
      {downloading ? <Loader2 className={`${iconClass} animate-spin`} /> : <FileDown className={iconClass} />}
      <span className="sr-only sm:not-sr-only sm:ml-1">{label}</span>
    </Button>
  );
}
