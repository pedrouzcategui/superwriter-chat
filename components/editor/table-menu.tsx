"use client";

import * as React from "react";
import { Table as TableIcon, Plus, Minus, Trash2 } from "lucide-react";
import { ToolbarButton } from "./toolbar-button";
import type { Editor } from "@tiptap/react";

interface TableMenuProps {
  editor: Editor;
}

export function TableMenu({ editor }: TableMenuProps) {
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

  const insertTable = () => {
    editor
      .chain()
      .focus()
      .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
      .run();
    setShowMenu(false);
  };

  const addColumn = () => {
    editor.chain().focus().addColumnAfter().run();
    setShowMenu(false);
  };

  const addRow = () => {
    editor.chain().focus().addRowAfter().run();
    setShowMenu(false);
  };

  const deleteColumn = () => {
    editor.chain().focus().deleteColumn().run();
    setShowMenu(false);
  };

  const deleteRow = () => {
    editor.chain().focus().deleteRow().run();
    setShowMenu(false);
  };

  const deleteTable = () => {
    editor.chain().focus().deleteTable().run();
    setShowMenu(false);
  };

  const isInTable = editor.isActive("table");

  return (
    <div className="relative" ref={menuRef}>
      <ToolbarButton
        onClick={() => setShowMenu(!showMenu)}
        isActive={isInTable}
        title="Table"
      >
        <TableIcon className="w-4 h-4" />
      </ToolbarButton>
      {showMenu && (
        <div className="absolute top-full left-0 mt-1 bg-popover border rounded-md shadow-lg z-50 min-w-[160px]">
          <button
            onClick={insertTable}
            className="w-full px-3 py-2 text-left text-sm hover:bg-muted flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Insert Table
          </button>
          {isInTable && (
            <>
              <button
                onClick={addColumn}
                className="w-full px-3 py-2 text-left text-sm hover:bg-muted flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Column
              </button>
              <button
                onClick={addRow}
                className="w-full px-3 py-2 text-left text-sm hover:bg-muted flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Row
              </button>
              <button
                onClick={deleteColumn}
                className="w-full px-3 py-2 text-left text-sm hover:bg-muted flex items-center gap-2"
              >
                <Minus className="w-4 h-4" />
                Delete Column
              </button>
              <button
                onClick={deleteRow}
                className="w-full px-3 py-2 text-left text-sm hover:bg-muted flex items-center gap-2"
              >
                <Minus className="w-4 h-4" />
                Delete Row
              </button>
              <button
                onClick={deleteTable}
                className="w-full px-3 py-2 text-left text-sm hover:bg-muted text-destructive flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete Table
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
