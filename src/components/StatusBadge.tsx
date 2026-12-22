import { LuCircleCheck, LuGraduationCap, LuHammer, LuLightbulb } from "react-icons/lu";
import type { IconType } from "react-icons";
import type { ProjectStatus } from "../content";

const styles: Record<ProjectStatus, { icon: IconType; className: string }> = {
  Concept: { icon: LuLightbulb, className: "bg-[#33290f] text-[#ffd98a]" },
  "In development": { icon: LuHammer, className: "bg-[#10316f] text-[#b9d4ff]" },
  "Academic project": { icon: LuGraduationCap, className: "bg-[#2a2563] text-[#d3ccff]" },
  Completed: { icon: LuCircleCheck, className: "bg-[#0d3b35] text-[#9cebd6]" },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const { icon: Icon, className } = styles[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[15px] font-semibold whitespace-nowrap ${className}`}>
      <Icon aria-hidden="true" size={15} />
      {status}
    </span>
  );
}
