interface ProgressBarProps {
  completed: number;
  total: number;
}

export function ProgressBar({ completed, total }: ProgressBarProps) {
  const label = `${completed}/${total} completed`;

  return (
    <div>
      <p
        aria-live="polite"
        className="mb-2 text-sm font-semibold tabular-nums text-slate-600"
      >
        {label}
      </p>
      <div
        aria-label="Board progress"
        aria-valuemax={total}
        aria-valuemin={0}
        aria-valuenow={completed}
        aria-valuetext={label}
        className="h-3 overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-[width] duration-500 ease-out motion-reduce:transition-none"
          style={{ width: `${(completed / total) * 100}%` }}
        />
      </div>
    </div>
  );
}
