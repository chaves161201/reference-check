import { describe, it, expect } from "vitest";
import { calculateDensityModifier } from "../density";

describe("calculateDensityModifier", () => {
  describe("step function curve", () => {
    it("<=10 employees: 1.25", () => {
      expect(calculateDensityModifier(5).modifier).toBe(1.25);
      expect(calculateDensityModifier(10).modifier).toBe(1.25);
    });

    it("<=30 employees: 1.15", () => {
      expect(calculateDensityModifier(11).modifier).toBe(1.15);
      expect(calculateDensityModifier(30).modifier).toBe(1.15);
    });

    it("<=100 employees: 1.05", () => {
      expect(calculateDensityModifier(50).modifier).toBe(1.05);
      expect(calculateDensityModifier(100).modifier).toBe(1.05);
    });

    it("<=500 employees: 1.0", () => {
      expect(calculateDensityModifier(200).modifier).toBe(1.0);
      expect(calculateDensityModifier(500).modifier).toBe(1.0);
    });

    it("<=2000 employees: 0.9", () => {
      expect(calculateDensityModifier(1000).modifier).toBe(0.9);
      expect(calculateDensityModifier(2000).modifier).toBe(0.9);
    });

    it("<=8000 employees: 0.8", () => {
      expect(calculateDensityModifier(5000).modifier).toBe(0.8);
      expect(calculateDensityModifier(8000).modifier).toBe(0.8);
    });

    it(">8000 employees: 0.75", () => {
      expect(calculateDensityModifier(10000).modifier).toBe(0.75);
      expect(calculateDensityModifier(50000).modifier).toBe(0.75);
    });
  });

  describe("null/invalid size handling", () => {
    it("null: neutral modifier, applied=false", () => {
      const result = calculateDensityModifier(null);
      expect(result.modifier).toBe(1.0);
      expect(result.applied).toBe(false);
    });

    it("0: neutral modifier, applied=false", () => {
      const result = calculateDensityModifier(0);
      expect(result.modifier).toBe(1.0);
      expect(result.applied).toBe(false);
    });

    it("negative: neutral modifier, applied=false", () => {
      const result = calculateDensityModifier(-5);
      expect(result.modifier).toBe(1.0);
      expect(result.applied).toBe(false);
    });
  });

  describe("density always applies when company size is valid", () => {
    it("applies regardless of evidence tier", () => {
      const result = calculateDensityModifier(50);
      expect(result.applied).toBe(true);
      expect(result.modifier).toBe(1.05);
    });
  });

  it("preserves companySize in result", () => {
    expect(calculateDensityModifier(42).companySize).toBe(42);
    expect(calculateDensityModifier(null).companySize).toBe(null);
  });
});
