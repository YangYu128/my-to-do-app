const cron = require('node-cron');
const { Todo } = require('../models');
const { Op } = require('sequelize');

cron.schedule('0 * * * *', async () => {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  // Find todos that are deleted, older than 7 days
  const todos = await Todo.findAll({
    where: {
      deleted: true,
      deletedAt: { [Op.lt]: sevenDaysAgo }
    }
  });

  for (let todo of todos) {
    // You can optionally add a 'hidden' field instead, or just hide on frontend
    console.log(`[Cron] Hiding expired deleted todo: ${todo.title}`);
    // No DB update needed unless you're tracking visibility
  }
});
