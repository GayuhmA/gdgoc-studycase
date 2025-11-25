const menuService = require("../services/ menu.service");

module.exports = {
  async create(req, res) {
    try {
      const data = await menuService.createMenu(req.body);
      res.status(201).json({
        message: "Menu created",
        data
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  async getAll(req, res) {
    try {
      const data = await menuService.getAllMenu();
      res.json({ data });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  async getById(req, res) {
    try {
      const data = await menuService.getById(req.params.id);
      if (!data) return res.status(404).json({ message: "Menu not found" });
      res.json({ data });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  async update(req, res) {
    try {
      const found = await menuService.getById(req.params.id);
      if (!found) return res.status(404).json({ message: "Menu not found" });

      const data = await menuService.updateMenu(req.params.id, req.body);
      res.json({
        message: "Menu updated",
        data,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  async delete(req, res) {
    try {
      const found = await menuService.getById(req.params.id);
      if (!found) return res.status(404).json({ message: "Menu not found" });

      await menuService.deleteMenu(req.params.id);

      res.json({ message: "Menu deleted" });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
};
