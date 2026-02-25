"use client";

import * as React from "react";
import { Download, FileText, FileDown } from "lucide-react";
import { ToolbarButton } from "./toolbar-button";
import type { Editor } from "@tiptap/react";
import TurndownService from "turndown";

interface DownloadMenuProps {
  editor: Editor;
}

export function DownloadMenu({ editor }: DownloadMenuProps) {
  const [showMenu, setShowMenu] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const downloadAsMarkdown = () => {
    const turndownService = new TurndownService({
      headingStyle: "atx",
      codeBlockStyle: "fenced",
    });

    // Add table support for turndown
    turndownService.addRule("table", {
      filter: "table",
      replacement: function (content, node) {
        const table = node as HTMLTableElement;
        const rows = Array.from(table.rows);
        if (rows.length === 0) return "";

        let markdown = "\n";
        rows.forEach((row, rowIndex) => {
          const cells = Array.from(row.cells);
          const cellContents = cells.map(
            (cell) => cell.textContent?.trim() || ""
          );
          markdown += "| " + cellContents.join(" | ") + " |\n";

          // Add header separator after first row
          if (rowIndex === 0) {
            markdown += "| " + cells.map(() => "---").join(" | ") + " |\n";
          }
        });
        return markdown + "\n";
      },
    });

    const markdown = turndownService.turndown(editor.getHTML());
    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "article.md";
    a.click();
    URL.revokeObjectURL(url);
    setShowMenu(false);
  };

  const downloadAsPDF = async () => {
    // Dynamically import html2pdf to avoid SSR issues
    const html2pdf = (await import("html2pdf.js")).default;

    const element = document.createElement("div");
    element.innerHTML = editor.getHTML();
    element.style.padding = "40px";
    element.style.fontFamily = "system-ui, sans-serif";
    element.style.fontSize = "14px";
    element.style.lineHeight = "1.6";

    // Style tables for PDF
    const tables = element.querySelectorAll("table");
    tables.forEach((table) => {
      table.style.borderCollapse = "collapse";
      table.style.width = "100%";
      table.style.marginBottom = "1em";
    });
    const cells = element.querySelectorAll("td, th");
    cells.forEach((cell) => {
      (cell as HTMLElement).style.border = "1px solid #ddd";
      (cell as HTMLElement).style.padding = "8px";
    });

    const opt = {
      margin: 10,
      filename: "article.pdf",
      image: { type: "jpeg" as const, quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" as const },
    };

    html2pdf().set(opt).from(element).save();
    setShowMenu(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      <ToolbarButton
        onClick={() => setShowMenu(!showMenu)}
        title="Download"
      >
        <Download className="w-4 h-4" />
      </ToolbarButton>
      {showMenu && (
        <div className="absolute top-full left-0 mt-1 bg-popover border rounded-md shadow-lg z-50 min-w-[160px]">
          <button
            onClick={downloadAsMarkdown}
            className="w-full px-3 py-2 text-left text-sm hover:bg-muted flex items-center gap-2"
          >
            <FileText className="w-4 h-4" />
            Download as Markdown
          </button>
          <button
            onClick={downloadAsPDF}
            className="w-full px-3 py-2 text-left text-sm hover:bg-muted flex items-center gap-2"
          >
            <FileDown className="w-4 h-4" />
            Download as PDF
          </button>
        </div>
      )}
    </div>
  );
}
