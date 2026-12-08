import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
} from "@/components/ui/empty";
import {
  clearRecentFiles,
  listRecentFiles,
  type RecentFile,
} from "@/lib/client/recent-files";
import { formatBytes } from "@/lib/format";

export function RecentFiles({
  title,
  empty,
  clearLabel,
}: {
  title: string;
  empty: string;
  clearLabel: string;
}) {
  const [items, setItems] = React.useState<RecentFile[]>([]);

  const refresh = React.useCallback(() => {
    void listRecentFiles().then(setItems);
  }, []);

  React.useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {items.length > 0 ? (
          <CardAction>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={async () => {
                await clearRecentFiles();
                refresh();
              }}
            >
              {clearLabel}
            </Button>
          </CardAction>
        ) : null}
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <Empty className="border-0 py-2">
            <EmptyHeader>
              <EmptyDescription>{empty}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <ul className="grid gap-2 sm:grid-cols-2">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="hover:bg-muted flex items-center gap-3 rounded-lg p-2"
                >
                  {item.thumbnail ? (
                    <img
                      src={item.thumbnail}
                      alt=""
                      width={40}
                      height={40}
                      className="size-10 rounded-md object-cover"
                    />
                  ) : (
                    <span className="bg-muted size-10 rounded-md" />
                  )}
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="truncate text-sm font-medium">{item.name}</span>
                    <span className="text-muted-foreground text-xs">
                      {formatBytes(item.size)}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
