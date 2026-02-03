import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({ tableName: "interest_calculations" })
export class InterestCalculation extends Model {
  @Column({
    type: DataType.UUID,
    primaryKey: true,
    defaultValue: DataType.UUIDV4,
  })
  id!: string;

  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  walletId!: string;

  @Column({
    type: DataType.DECIMAL(20, 8),
    allowNull: false,
  })
  principal!: string;

  @Column({
    type: DataType.DECIMAL(20, 8),
    allowNull: false,
  })
  dailyInterest!: string;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  calculationDate!: Date;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  daysInYear!: number; // 365 or 366 for leap years
}
