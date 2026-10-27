import { describe, it, expect } from "vitest";
import { BudgetController } from "../budget";

describe("BudgetController", () => {
  it("tracks spending correctly", () => {
    const budget = new BudgetController(10);

    expect(budget.remaining).toBe(10);
    expect(budget.canSpend(5)).toBe(true);

    budget.record({
      endpoint: "/test",
      params: {},
      credits: 3,
      resultCount: 5,
    });

    expect(budget.spent).toBe(3);
    expect(budget.remaining).toBe(7);
  });

  it("prevents overspending", () => {
    const budget = new BudgetController(5);
    budget.record({
      endpoint: "/test",
      params: {},
      credits: 4,
      resultCount: 1,
    });

    expect(budget.canSpend(2)).toBe(false);
    expect(budget.canSpend(1)).toBe(true);
  });

  it("detects duplicate queries", () => {
    const budget = new BudgetController(20);

    const params = { company: "Acme", count: 10 };
    expect(budget.isDuplicate("/search", params)).toBe(false);
    expect(budget.isDuplicate("/search", params)).toBe(true);
    expect(budget.isDuplicate("/search", { company: "Other", count: 10 })).toBe(false);
  });

  it("logs queries with timestamps", () => {
    const budget = new BudgetController(10);
    budget.record({
      endpoint: "/linkedin/user",
      params: { user: "test" },
      credits: 1,
      resultCount: 1,
    });

    const state = budget.getState();
    expect(state.queries).toHaveLength(1);
    expect(state.queries[0].endpoint).toBe("/linkedin/user");
    expect(state.queries[0].timestamp).toBeGreaterThan(0);
  });

  it("returns immutable state", () => {
    const budget = new BudgetController(10);
    const state1 = budget.getState();
    budget.record({
      endpoint: "/test",
      params: {},
      credits: 1,
      resultCount: 0,
    });
    const state2 = budget.getState();

    expect(state1.spent).toBe(0);
    expect(state2.spent).toBe(1);
  });
});
