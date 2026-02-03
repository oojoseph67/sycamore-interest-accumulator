"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("interest_calculations", {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        defaultValue: Sequelize.UUIDV4,
      },
      walletId: {
        type: Sequelize.UUID,
        allowNull: false,
      },
      principal: {
        type: Sequelize.DECIMAL(20, 8),
        allowNull: false,
      },
      dailyInterest: {
        type: Sequelize.DECIMAL(20, 8),
        allowNull: false,
      },
      calculationDate: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      daysInYear: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("interest_calculations");
  },
};
