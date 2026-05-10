interface BadgeProps {
  label: string;
  color?: 'teal' | 'blue' | 'purple' | 'amber' | 'slate';
}

const colorMap: Record<string, string> = {
  teal: 'bg-teal-100 text-teal-800',
  blue: 'bg-blue-100 text-blue-800',
  purple: 'bg-purple-100 text-purple-800',
  amber: 'bg-amber-100 text-amber-800',
  slate: 'bg-slate-100 text-slate-700',
};

export default function Badge({ label, color = 'teal' }: BadgeProps) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${colorMap[color]}`}>
      {label}
    </span>
  );
}
