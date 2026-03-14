import { Loader2 } from "lucide-react";
import type { UIToolInvocation } from "ai";

interface ToolInvocationDisplayProps {
  tool: UIToolInvocation;
}

function getLabel(tool: UIToolInvocation): string {
  if (tool.toolName === "str_replace_editor") {
    const args = tool.input as { command?: string; path?: string };
    const filename = args.path?.split("/").pop() ?? args.path;

    switch (args.command) {
      case "create":
        return filename ? `Creating ${filename}` : "Creating file";
      case "str_replace":
      case "insert":
        return filename ? `Editing ${filename}` : "Editing file";
      case "view":
        return filename ? `Reading ${filename}` : "Reading file";
      default:
        return filename ? `Updating ${filename}` : "Updating file";
    }
  }

  return tool.toolName;
}

export function ToolInvocationDisplay({ tool }: ToolInvocationDisplayProps) {
  const label = getLabel(tool);
  const isDone = tool.state === "result";

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs font-mono border border-neutral-200">
      {isDone ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
      ) : (
        <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
      )}
      <span className="text-neutral-700">{label}</span>
    </div>
  );
}
