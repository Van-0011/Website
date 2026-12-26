const INCHES_PER_METRE = 39.37;

export type LoomInput = { rpm: number; pick: number; hours: number; efficiency: number; beam: number };

// shortcut: shrinkage of the warp is not counted, add it if factories ask for exact days
export function beamLife({ rpm, pick, hours, efficiency, beam }: LoomInput) {
  const metresPerDay = (rpm * 60 * hours * (efficiency / 100)) / (pick * INCHES_PER_METRE);
  const days = beam / metresPerDay;
  return metresPerDay > 0 && Number.isFinite(metresPerDay) && days > 0 ? { metresPerDay, days } : null;
}
