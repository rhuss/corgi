import type { Revision } from "../formats";

export const revision: Revision = {
  id: "9155023963b4",
  parent: "904e5f6a3ee6",
  description: "Store when automatic compaction was observed",
  // Older tails default to an undated compaction observation.
  up: value => value,
  down: value => value,
};
