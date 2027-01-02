import { add, subtract } from "./calculator";

describe("Calculator", () => {
  test("should add two numbers", () => {
    expect(add(5, 3)).toBe(8);
  });

  test("should subtract two numbers", () => {
    expect(subtract(5, 3)).toBe(2);
  });
});
