import General from "../models/generalModel.js";

export const createGeneral = async (req, res) => {
  try {
    const result = await General.create(req.body);
    res.json({ message: "General record created", id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err });
  }
};

export const getAllGeneral = async (req, res) => {
  try {
    const rows = await General.getAll();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err });
  }
};

export const getGeneralById = async (req, res) => {
  try {
    const row = await General.getById(req.params.id);
    if (!row) return res.status(404).json({ message: "Not found" });
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err });
  }
};

export const updateGeneral = async (req, res) => {
  try {
    await General.update(req.params.id, req.body);
    res.json({ message: "General record updated" });
  } catch (err) {
    res.status(500).json({ error: err });
  }
};

export const deleteGeneral = async (req, res) => {
  try {
    await General.delete(req.params.id);
    res.json({ message: "General record deleted" });
  } catch (err) {
    res.status(500).json({ error: err });
  }
};

