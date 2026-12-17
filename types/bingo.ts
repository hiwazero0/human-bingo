export const GRID_SIZE = 4;
export const CELL_COUNT = GRID_SIZE * GRID_SIZE;
export const STORAGE_KEY = "human-bingo:board:v1";

/** One per square, in row order. Keep exactly CELL_COUNT entries. */
export const PROMPTS: readonly string[] = [
  "Lives outside the Big Three cities of Cebu",
  "Doesn't have an iPhone",
  "Wears glasses",
  "Has a pet",
  "Duathlete",
  "Is the youngest child",
  "You and this person share the same music taste",
  "Left-handed",
  "Has a tattoo",
  "Has a partner",
  "Has been in Kyocera for more than 2 years",
  "Has a gay/lesbian sibling",
  "Has travelled to more than 3 countries",
  "Same birth month as you",
  "First job is Kyocera",
  "Watched/read the Dune trilogy",
];

export interface BingoPhoto {
  /** Compressed, square JPEG as a data URL. */
  dataUrl: string;
  /** Epoch milliseconds. Also identifies the photo, so a retake re-animates. */
  takenAt: number;
}

export type BingoSquare = BingoPhoto | null;

/** Always CELL_COUNT long, in row order. */
export type BingoBoardState = readonly BingoSquare[];

/** "camera" opens the front camera; "library" opens the photo picker. */
export type PhotoSource = "camera" | "library";

export const EMPTY_BOARD: BingoBoardState = Array.from(
  { length: CELL_COUNT },
  () => null,
);

export function countPhotos(board: BingoBoardState): number {
  return board.filter((square) => square !== null).length;
}

function isSquare(value: unknown): value is BingoSquare {
  if (value === null) return true;
  if (typeof value !== "object") return false;
  const photo = value as Partial<BingoPhoto>;
  return (
    typeof photo.dataUrl === "string" &&
    photo.dataUrl.startsWith("data:image/") &&
    typeof photo.takenAt === "number"
  );
}

/** Guards against corrupt or outdated saved data. */
export function isBoardState(value: unknown): value is BingoBoardState {
  return (
    Array.isArray(value) && value.length === CELL_COUNT && value.every(isSquare)
  );
}
