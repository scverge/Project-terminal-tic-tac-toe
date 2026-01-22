import { validateMove } from "../move-maker";
import { makeMove } from "../move-maker";

/*A move is represented by 2 numbers separated by a comma.
        The first number is the row (1, 2 or 3) and the second number is the column (1, 2 or 3).
            Some valid example moves are 1,3 and 2,2.
            Some invalid examples are 0,1 and 2-1.
Also, a move can only be made in a free space ('_') on the board.*/

const falseIf = "validateMove should return false if ";

test(
  falseIf +
    "the move doesn't respect the format '2 numbers separated by a coma'",
  () => {
    const board = [
      ["X", "_", "_"],
      ["_", "X", "_"],
      ["O", "O", "X"],
    ];

    expect(validateMove("2-3", board)).toBe(false);
    expect(validateMove("2-1", board)).toBe(false);
    expect(validateMove("a,2", board)).toBe(false);
    expect(validateMove("1,b", board)).toBe(false);
    expect(validateMove("1 1", board)).toBe(false);
    expect(validateMove("1", board)).toBe(false);
    expect(validateMove("1,1,1", board)).toBe(false);
  },
);

test(falseIf + "the moves are not inside the board bounds", () => {
  const board = [
    ["X", "_", "_"],
    ["_", "X", "_"],
    ["O", "O", "X"],
  ];

  expect(validateMove("0,1", board)).toBe(false);
  expect(validateMove("1,4", board)).toBe(false);
  expect(validateMove("1,0", board)).toBe(false);
  expect(validateMove("4,1", board)).toBe(false);
  expect(validateMove("1,2", board)).toBe(true);
});

test(falseIf + "the position has already been played", () => {
  const board = [
    ["X", "_", "_"],
    ["_", "X", "_"],
    ["O", "O", "X"],
  ];

  expect(validateMove("1,1", board)).toBe(false);
  expect(validateMove("3,1", board)).toBe(false);
  expect(validateMove("1,2", board)).toBe(true);
});

/*
Check that the move is valid using the validateMove function.
        If the move is not valid, the function should just return false.
        If the move is valid, the function should:
            - Update the board with the player's value ('X' or 'O') in the correct position
            - Return true
*/

test("makeMove should return false if the move is not valid", () => {
  const board = [
    ["X", "_", "_"],
    ["_", "X", "_"],
    ["O", "O", "X"],
  ];

  const player = "O";

  expect(makeMove(board, "2-3", player)).toBe(false);
});

test("makeMove should return true and update board", () => {
  let board = [
    ["X", "_", "_"],
    ["_", "X", "_"],
    ["O", "O", "X"],
  ];

  const player = "O";

  expect(makeMove(board, "1,2", player)).toBe(true);
  expect(board[1 - 1][2 - 1]).toBe("O");
});
