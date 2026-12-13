export const GRID_SIZE = 4;
export const CELL_COUNT = GRID_SIZE * GRID_SIZE;
export const STORAGE_KEY = "human-bingo:board:v1";

/** One per square, in row order. Keep exactly CELL_COUNT entries. */
export const PROMPTS: readonly string[] = [
  "Has a pet",
  "Enjoys cooking",
  "Plays a sport",
  "Has worked here more than 2 years",
  "Has a spouse / partner",
  "Joined the company this year",
  "FREE - take a selfie",
  "Wears glasses",
  "Loves coffee",
  "Noisy workmate",
  "Enjoys reading books, novels, manga, etc.",
  "Has a tattoo",
  "Has a sweet tooth",
  "Has a driver's license",
  "Enjoys online shopping",
  "Has traveled outside the country",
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
