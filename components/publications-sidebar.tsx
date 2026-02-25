"use client";

import * as React from "react";
import {
  Plus,
  FileText,
  Trash2,
  PenLine,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type PublicationStatus = "draft" | "published";

export interface Publication {
  id: string;
  title: string;
  status: PublicationStatus;
  createdAt: Date;
  updatedAt: Date;
}

interface PublicationsSidebarProps {
  publications: Publication[];
  activePublicationId: string | null;
  onSelectPublication: (id: string) => void;
  onCreatePublication: () => void;
  onDeletePublication: (id: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  className?: string;
}

export function PublicationsSidebar({
  publications,
  activePublicationId,
  onSelectPublication,
  onCreatePublication,
  onDeletePublication,
  isCollapsed,
  onToggleCollapse,
  className,
}: PublicationsSidebarProps) {
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  return (
    <div
      className={cn(
        "flex flex-col h-full bg-muted/50 border-r transition-all duration-300",
        isCollapsed ? "w-[60px]" : "w-[200px]",
        className,
      )}
    >
      {/* Header */}
      <div className="p-2 border-b flex items-center gap-2">
        <Button
          onClick={onToggleCollapse}
          variant="ghost"
          size="icon"
          className="flex-shrink-0 w-8 h-8"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <PanelLeft className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </Button>
        {!isCollapsed && (
          <Button
            onClick={onCreatePublication}
            variant="outline"
            size="sm"
            className="flex-1 justify-start gap-2"
          >
            <Plus className="w-4 h-4" />
            <span className="text-xs">New</span>
          </Button>
        )}
        {isCollapsed && (
          <Button
            onClick={onCreatePublication}
            variant="ghost"
            size="icon"
            className="w-8 h-8"
            title="New Publication"
          >
            <Plus className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Publications List */}
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {publications.length === 0 ? (
            <div
              className={cn("text-center", isCollapsed ? "py-4" : "px-3 py-8")}
            >
              <FileText
                className={cn(
                  "mx-auto text-muted-foreground/50",
                  isCollapsed ? "w-5 h-5" : "w-8 h-8 mb-2",
                )}
              />
              {!isCollapsed && (
                <p className="text-xs text-muted-foreground">
                  No publications yet
                </p>
              )}
            </div>
          ) : (
            publications.map((pub) => (
              <div
                key={pub.id}
                className={cn(
                  "group relative rounded-lg transition-colors cursor-pointer",
                  activePublicationId === pub.id
                    ? "bg-primary/10"
                    : "hover:bg-muted",
                )}
                onMouseEnter={() => setHoveredId(pub.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelectPublication(pub.id)}
                title={isCollapsed ? pub.title : undefined}
              >
                <div
                  className={cn(
                    "flex items-center gap-2",
                    isCollapsed ? "px-2 py-2 justify-center" : "px-3 py-2",
                  )}
                >
                  <FileText
                    className={cn(
                      "flex-shrink-0 text-muted-foreground",
                      isCollapsed ? "w-5 h-5" : "w-4 h-4",
                    )}
                  />
                  {!isCollapsed && (
                    <>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p
                            className={cn(
                              "text-xs font-medium truncate flex-1",
                              activePublicationId === pub.id && "text-primary",
                            )}
                          >
                            {pub.title || "Untitled"}
                          </p>
                          <Badge
                            variant={
                              pub.status === "published"
                                ? "success"
                                : "secondary"
                            }
                            className="text-[9px] px-1.5 py-0 h-4"
                          >
                            {pub.status}
                          </Badge>
                        </div>
                        <p className="text-[10px] text-muted-foreground truncate">
                          {formatDate(pub.updatedAt)}
                        </p>
                      </div>
                      {hoveredId === pub.id && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeletePublication(pub.id);
                          }}
                        >
                          <Trash2 className="w-3 h-3 text-muted-foreground hover:text-destructive" />
                        </Button>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className={cn("p-2 border-t", isCollapsed && "flex justify-center")}>
        <div
          className={cn(
            "flex items-center gap-2 text-muted-foreground",
            isCollapsed && "justify-center",
          )}
        >
          <PenLine className="w-4 h-4" />
          {!isCollapsed && (
            <span className="text-[10px] font-medium">Superwriter</span>
          )}
        </div>
      </div>
    </div>
  );
}

function formatDate(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
