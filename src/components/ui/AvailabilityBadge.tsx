/** Static "available for work" pill (no status API needed). */
export default function AvailabilityBadge({ label }: { label: string }) {
  return (
    <span className="availability-inline">
      <span aria-hidden="true" data-status="available" className="availability-dot" />
      <span>{label}</span>
    </span>
  );
}
