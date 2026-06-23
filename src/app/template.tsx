export default function Template({ children }: { children: React.ReactNode }) {
  // Unlike layout.tsx, this component re-mounts (re-renders from scratch) on every navigation.
  // Use it when you need fresh state or animations to replay between page visits.

  return <>{children}</>;
}
