import { Request, Response } from "express";
import Decimal from "decimal.js";
import { AppError } from "../../global/errors";
import { User, InterestCalculation } from "../../models";

export class InterestController {
  private static readonly ANNUAL_RATE = new Decimal("27.5"); // 27.5%

  constructor() {}

  static isLeapYear(year: number): boolean {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  }

  static getDaysInYear(date: Date): number {
    return this.isLeapYear(date.getFullYear()) ? 366 : 365;
  }

  static calculateDailyInterest(
    principal: string | number,
    date: Date = new Date(),
    days: number = 1
  ): string {
    const principalDecimal = new Decimal(principal);
    const daysInYear = this.getDaysInYear(date);
    const daysDecimal = new Decimal(days);

    // calculating daily interest = (principal × 27.5 × Days) / daysInYear / 100
    const interest = principalDecimal
      .times(this.ANNUAL_RATE)
      .times(daysDecimal)
      .div(daysInYear)
      .div(100);

    return interest.toFixed(8);
  }

  static async recordDailyInterest(
    walletId: string,
    principal: string | number,
    date: Date = new Date()
  ): Promise<InterestCalculation> {
    const dailyInterest = this.calculateDailyInterest(principal, date);
    const daysInYear = this.getDaysInYear(date);

    return await InterestCalculation.create({
      walletId,
      principal: new Decimal(principal).toFixed(8),
      dailyInterest,
      calculationDate: date,
      daysInYear,
    });
  }

  static async getTotalInterest(
    walletId: string,
    startDate: Date,
    endDate: Date
  ): Promise<string> {
    const records = await InterestCalculation.findAll({
      where: {
        walletId,
        calculationDate: {
          $between: [startDate, endDate],
        },
      },
    });

    const total = records.reduce(
      (sum, record) => sum.plus(new Decimal(record.dailyInterest)),
      new Decimal(0)
    );

    return total.toFixed(8);
  }

  static calculateCompoundInterest(
    principal: string | number,
    startDate: Date,
    endDate: Date
  ): string {
    let currentPrincipal = new Decimal(principal);
    let currentDate = new Date(startDate);

    while (currentDate <= endDate) {
      const dailyInterest = new Decimal(
        this.calculateDailyInterest(currentPrincipal.toString(), currentDate)
      );
      currentPrincipal = currentPrincipal.plus(dailyInterest);
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return currentPrincipal.toFixed(8);
  }
}
