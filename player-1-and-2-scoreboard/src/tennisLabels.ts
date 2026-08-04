/** Convert a raw point count (0, 1, 2, 3+) into a tennis call. */
export function pointToTennisLabel(points: number): string {
  if (points === 0) {
    return "love";
  } else if (points === 1) {
    return "fifteen";
  } else if (points === 2) {
    return "thirty";
  } else if (points === 3) {
    return "forty";
  } else {
    return "forty";
  }
}
