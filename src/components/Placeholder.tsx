interface PlaceholderProps {
  className?: string;
  rounded?: boolean;
}

export default function Placeholder({ className = '', rounded = false }: PlaceholderProps) {
  return (
    <div
      className={`animate-pulse ${rounded ? 'rounded-full' : ''} ${className}`}
      style={{ background: 'linear-gradient(135deg, #d8eaf5, #f5f9fc)' }}
    />
  );
}
