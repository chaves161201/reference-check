import type { BudgetState, QueryLog } from "./types";

const DEFAULT_BUDGET = 36;

export class BudgetController {
  private state: BudgetState;
  private seenKeys = new Set<string>();

  constructor(totalBudget: number = DEFAULT_BUDGET) {
    this.state = {
      totalBudget,
      spent: 0,
      remaining: totalBudget,
      queries: [],
    };
  }

  canSpend(credits: number): boolean {
    return this.state.remaining >= credits;
  }

  record(log: Omit<QueryLog, "timestamp">): void {
    const entry: QueryLog = { ...log, timestamp: Date.now() };
    this.state.queries.push(entry);
    this.state.spent += log.credits;
    this.state.remaining = this.state.totalBudget - this.state.spent;
  }

  isDuplicate(endpoint: string, params: Record<string, unknown>): boolean {
    const key = `${endpoint}:${JSON.stringify(params, Object.keys(params).sort())}`;
    if (this.seenKeys.has(key)) return true;
    this.seenKeys.add(key);
    return false;
  }

  getState(): BudgetState {
    return { ...this.state, queries: [...this.state.queries] };
  }

  get spent(): number {
    return this.state.spent;
  }

  get remaining(): number {
    return this.state.remaining;
  }

  get queries(): readonly QueryLog[] {
    return this.state.queries;
  }
}
