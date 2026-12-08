import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { CardContent } from "@/components/ui/card";
import { Dropzone } from "@/components/ui/dropzone";
import { Label } from "@/components/ui/label";
import {
  FileClientError,
  assertFileSize,
  matchesAccept,
  sniffFile,
  type FileClientErrorCode,
} from "@/lib/client/file";
import { useI18n } from "@/lib/i18n/context";

export type DropZoneProps = {
  accept?: string;
  multiple?: boolean;
  maxBytes?: number;
  onFiles: (files: File[]) => void;
  label?: string;
  hint?: string;
  compact?: boolean;
};

export function DropZone({
  accept,
  multiple = false,
  maxBytes,
  onFiles,
  label,
  hint,
  compact = false,
}: DropZoneProps) {
  const { messages } = useI18n();
  const errorMessages: Record<FileClientErrorCode, string> = {
    "too-large": messages.files.tooLarge,
    "invalid-type": messages.files.invalidType,
    "read-failed": messages.files.readFailed,
  };
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);

  const handleFiles = React.useCallback(
    async (list: FileList | File[]) => {
      const incoming = Array.from(list);
      const accepted: File[] = [];
      for (const file of incoming) {
        try {
          assertFileSize(file, maxBytes);
          const sniffed = await sniffFile(file);
          if (!matchesAccept(file, accept, sniffed ?? file.type)) {
            throw new FileClientError("invalid-type", messages.files.invalidType);
          }
          accepted.push(file);
        } catch (error) {
          const code = error instanceof FileClientError ? error.code : "read-failed";
          toast.error(errorMessages[code]);
        }
      }
      if (accepted.length > 0) onFiles(multiple ? accepted : accepted.slice(0, 1));
    },
    [accept, errorMessages, maxBytes, messages.files.invalidType, multiple, onFiles],
  );

  const browseLabel = label ?? messages.files.drop;
  const showHint = hint !== undefined ? Boolean(hint) : !compact;

  return (
    <Dropzone
      isDragging={dragging}
      className={cn(compact && "cursor-pointer")}
      onClick={
        compact
          ? (event) => {
              if ((event.target as HTMLElement).closest("button")) return;
              inputRef.current?.click();
            }
          : undefined
      }
      onDragEnter={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(event) => {
        event.preventDefault();
        setDragging(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        void handleFiles(event.dataTransfer.files);
      }}
    >
      <CardContent
        className={cn("flex flex-col items-center", compact ? "gap-0 py-4" : "gap-3 py-8")}
      >
        <Label className={cn("text-center text-pretty", compact ? "text-sm font-medium" : "text-base")}>
          {browseLabel}
        </Label>
        {showHint ? (
          <p className="text-muted-foreground text-sm">{hint ?? messages.files.orBrowse}</p>
        ) : null}
        {!compact ? (
          <Button
            type="button"
            variant="outline"
            size="default"
            onClick={() => inputRef.current?.click()}
          >
            {messages.files.browse}
          </Button>
        ) : null}
        <input
          ref={inputRef}
          type="file"
          className="sr-only"
          accept={accept}
          multiple={multiple}
          aria-label={messages.files.browse}
          onChange={(event) => {
            if (event.target.files) void handleFiles(event.target.files);
            event.target.value = "";
          }}
        />
      </CardContent>
    </Dropzone>
  );
}
