const db = require("../db/db");

module.exports = {
  createMenu(data) {
    return new Promise((resolve, reject) => {
      const { name, category, calories, price, ingredients, description } = data;

      db.run(
        `INSERT INTO menu (name, category, calories, price, ingredients, description)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [name, category, calories, price, JSON.stringify(ingredients), description],
        function (err) {
          if (err) return reject(err);

          resolve({
            id: this.lastID,
            ...data,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          });
        }
      );
    });
  },

  getAllMenu() {
    return new Promise((resolve, reject) => {
      db.all(`SELECT * FROM menu`, [], (err, rows) => {
        if (err) return reject(err);

        const data = rows.map((row) => ({
          ...row,
          ingredients: JSON.parse(row.ingredients || "[]"),
        }));

        resolve(data);
      });
    });
  },

  getById(id) {
    return new Promise((resolve, reject) => {
      db.get(`SELECT * FROM menu WHERE id = ?`, [id], (err, row) => {
        if (err) return reject(err);
        if (!row) return resolve(null);

        row.ingredients = JSON.parse(row.ingredients || "[]");
        resolve(row);
      });
    });
  },

  updateMenu(id, data) {
    return new Promise((resolve, reject) => {
      const { name, category, calories, price, ingredients, description } = data;

      db.run(
        `UPDATE menu 
         SET name=?, category=?, calories=?, price=?, ingredients=?, description=?, updated_at=CURRENT_TIMESTAMP 
         WHERE id=?`,
        [
          name,
          category,
          calories,
          price,
          JSON.stringify(ingredients),
          description,
          id,
        ],
        function (err) {
          if (err) return reject(err);
          resolve({ id, ...data });
        }
      );
    });
  },

  deleteMenu(id) {
    return new Promise((resolve, reject) => {
      db.run(`DELETE FROM menu WHERE id=?`, [id], function (err) {
        if (err) return reject(err);
        resolve(true);
      });
    });
  },
};
