import Decimal from "decimal.js";
import { InterestController } from "../controllers";

describe("InterestController", () => {
  describe("isLeapYear", () => {
    it("should identify leap years correctly", () => {
      expect(InterestController.isLeapYear(2024)).toBe(true);
      expect(InterestController.isLeapYear(2000)).toBe(true);
      expect(InterestController.isLeapYear(2023)).toBe(false);
      expect(InterestController.isLeapYear(1900)).toBe(false);
      expect(InterestController.isLeapYear(2400)).toBe(true);
    });
  });

  describe("getDaysInYear", () => {
    it("should return 366 for leap years", () => {
      expect(InterestController.getDaysInYear(new Date("2024-01-01"))).toBe(
        366
      );
    });

    it("should return 365 for non-leap years", () => {
      expect(InterestController.getDaysInYear(new Date("2023-01-01"))).toBe(
        365
      );
    });
  });

  describe("calculateDailyInterest", () => {
    it("should calculate daily interest for regular year", () => {
      const principal = "1000";
      const date = new Date("2023-01-01");
      const interest = InterestController.calculateDailyInterest(
        principal,
        date
      );

      expect(interest).toBe("0.75342466");
    });

    it("should calculate daily interest for leap year", () => {
      const principal = "1000";
      const date = new Date("2024-01-01");
      const interest = InterestController.calculateDailyInterest(
        principal,
        date
      );

      expect(interest).toBe("0.75136612");
    });

    it("should handle large principal amounts without precision loss", () => {
      const principal = "999999999.99";
      const date = new Date("2023-01-01");
      const interest = InterestController.calculateDailyInterest(
        principal,
        date
      );

      const expected = new Decimal(principal)
        .times("27.5")
        .div(365)
        .div(100)
        .toFixed(8);

      expect(interest).toBe(expected);
    });

    it("should calculate interest for multiple days", () => {
      const principal = "5000";
      const date = new Date("2023-06-15");
      const days = 30;
      const interest = InterestController.calculateDailyInterest(
        principal,
        date,
        days
      );

      expect(interest).toBe("113.01369863");
    });

    it("should handle small principal amounts", () => {
      const principal = "0.01";
      const date = new Date("2023-01-01");
      const interest = InterestController.calculateDailyInterest(
        principal,
        date
      );

      expect(interest).toBe("0.00000753");
    });

    it("should return zero for zero principal", () => {
      const interest = InterestController.calculateDailyInterest(
        "0",
        new Date()
      );
      expect(interest).toBe("0.00000000");
    });

    it("should handle string and number inputs equally", () => {
      const date = new Date("2023-01-01");
      const stringInterest = InterestController.calculateDailyInterest(
        "1000",
        date
      );
      const numberInterest = InterestController.calculateDailyInterest(
        1000,
        date
      );

      expect(stringInterest).toBe(numberInterest);
    });
  });

  describe("calculateCompoundInterest", () => {
    it("should calculate compound interest over multiple days", () => {
      const principal = "1000";
      const startDate = new Date("2023-01-01");
      const endDate = new Date("2023-01-10"); // 10 days

      const finalAmount = InterestController.calculateCompoundInterest(
        principal,
        startDate,
        endDate
      );

      const simpleInterest = new Decimal(
        InterestController.calculateDailyInterest(principal, startDate, 10)
      );
      const finalDecimal = new Decimal(finalAmount);

      expect(
        finalDecimal.greaterThan(new Decimal(principal).plus(simpleInterest))
      ).toBe(true);
    });

    it("should handle leap year boundary correctly", () => {
      const principal = "10000";
      const startDate = new Date("2023-12-30");
      const endDate = new Date("2024-01-05"); // crosses leap year boundary

      const finalAmount = InterestController.calculateCompoundInterest(
        principal,
        startDate,
        endDate
      );

      expect(new Decimal(finalAmount).greaterThan(principal)).toBe(true);
    });
  });

  describe("Precision Tests", () => {
    it("should not have floating-point errors", () => {
      const principal = "0.1";
      const date = new Date("2023-01-01");
      const interest = InterestController.calculateDailyInterest(
        principal,
        date
      );

      expect(interest).toBe("0.00007534");
    });

    it("should maintain precision across multiple calculations", () => {
      let accumulated = new Decimal("1000");
      const date = new Date("2023-01-01");

      // accumulate interest 365 times
      for (let i = 0; i < 365; i++) {
        const interest = new Decimal(
          InterestController.calculateDailyInterest(
            accumulated.toString(),
            date
          )
        );
        accumulated = accumulated.plus(interest);
      }

      expect(accumulated.toNumber()).toBeCloseTo(1316.39, 2);

      expect(accumulated.toNumber()).toBeGreaterThan(1275);
    });

    it("should handle edge case: Feb 29 in leap year", () => {
      const principal = "1000";
      const leapDate = new Date("2024-02-29");
      const interest = InterestController.calculateDailyInterest(
        principal,
        leapDate
      );

      expect(InterestController.getDaysInYear(leapDate)).toBe(366);
      expect(interest).toBe("0.75136612");
    });
  });
});
