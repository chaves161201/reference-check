import { describe, it, expect } from "vitest";
import { calculateDensityModifier } from "../density";

describe("calculateDensityModifier", () => {
  describe("step function curve", () => {
    it("<=10 employees: 1.25", () => {
      expect(calculateDensityModifier(5, 2).modifier).toBe(1.25);
      expect(calculateDensityModifier(10, 2).modifier).toBe(1.25);
    });

    it("<=30 employees: 1.15", () => {
      expect(calculateDensityModifier(11, 2).modifier).toBe(1.15);
      expect(calculateDensityModifier(30, 2).modifier).toBe(1.15);
    });

    it("<=100 employees: 1.05", () => {
      expect(calculateDensityModifier(50, 2).modifier).toBe(1.05);
      expect(calculateDensityModifier(100, 2).modifier).toBe(1.05);
    });

    it("<=500 employees: 1.0", () => {
      expect(calculateDensityModifier(200, 2).modifier).toBe(1.0);
      expect(calculateDensityModifier(500, 2).modifier).toBe(1.0);
    });

    it("<=2000 employees: 0.9", () => {
      expect(calculateDensityModifier(1000, 2).modifier).toBe(0.9);
      expect(calculateDensityModifier(2000, 2).modifier).toBe(0.9);
    });

    it("<=8000 employees: 0.8", () => {
      expect(calculateDensityModifier(5000, 2).modifier).toBe(0.8);
      expect(calculateDensityModifier(8000, 2).modifier).toBe(0.8);
    });

    it(">8000 employees: 0.75", () => {
      expect(calculateDensityModifier(10000, 2).modifier).toBe(0.75);
      expect(calculateDensityModifier(50000, 2).modifier).toBe(0.75);
    });
  });

  describe("null/invalid size handling", () => {
    it("null: neutral modifier, applied=false", () => {
      const result = calculateDensityModifier(null, 2);
      expect(result.modifier).toBe(1.0);
      expect(result.applied).toBe(false);
    });

    it("0: neutral modifier, applied=false", () => {
      const result = calculateDensityModifier(0, 2);
      expect(result.modifier).toBe(1.0);
      expect(result.applied).toBe(false);
    });

    it("negative: neutral modifier, applied=false", () => {
      const result = calculateDensityModifier(-5, 2);
      expect(result.modifier).toBe(1.0);
      expect(result.applied).toBe(false);
    });
  });

  describe("tier gate", () => {
    it("Tier 1: applied", () => {
      const result = calculateDensityModifier(50, 1);
      expect(result.applied).toBe(true);
    });

    it("Tier 2: applied", () => {
      const result = calculateDensityModifier(50, 2);
      expect(result.applied).toBe(true);
    });

    it("Tier 3: applied", () => {
      const result = calculateDensityModifier(50, 3);
      expect(result.applied).toBe(true);
    });

    it("Tier 4: NOT applied", () => {
      const result = calculateDensityModifier(50, 4);
      expect(result.applied).toBe(false);
      expect(result.modifier).toBe(1.0);
    });
  });

  it("preserves companySize in result", () => {
    expect(calculateDensityModifier(42, 2).companySize).toBe(42);
    expect(calculateDensityModifier(null, 2).companySize).toBe(null);
  });
});
