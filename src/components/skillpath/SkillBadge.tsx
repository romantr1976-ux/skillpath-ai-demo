import { Badge } from "@/components/ui/Badge";

type SkillBadgeProps = {
  children: string;
};

export function SkillBadge({ children }: SkillBadgeProps) {
  return <Badge variant="blue">{children}</Badge>;
}

