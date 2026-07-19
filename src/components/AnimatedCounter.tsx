const COUT_SOLUTIONS_FOUNDING_YEAR = 2015;
const LEGACY_EXPERTISE_COUNTER_VALUE = 10;

interface AnimatedCounterProps {
  from: number;
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

export default function AnimatedCounter(props: AnimatedCounterProps) {
  const { to, suffix = '', prefix = '' } = props;
  const resolvedTo = to === LEGACY_EXPERTISE_COUNTER_VALUE && prefix === '+' && suffix === ''
    ? Math.max(0, new Date().getFullYear() - COUT_SOLUTIONS_FOUNDING_YEAR)
    : to;

  return (
    <span className="tabular-nums" aria-label={`${prefix}${resolvedTo}${suffix}`}>
      {prefix}{resolvedTo}{suffix}
    </span>
  );
}
