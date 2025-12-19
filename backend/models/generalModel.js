import db from "../config/db.js";

const General = {
  async create(data) {
    const sql = `
      INSERT INTO general 
      (g_q1, g_q2, g_q3, g_q4, g_q5, g_q6, g_q7, g_name, g_mobile)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const [result] = await db.query(sql, [
      data.g_q1,
      data.g_q2,
      data.g_q3,
      data.g_q4,
      data.g_q5,
      data.g_q6,
      data.g_q7,
      data.g_name,
      data.g_mobile
    ]);
    return result;
  },

  async getAll() {
    const [rows] = await db.query("SELECT * FROM general");
    return rows;
  },

  async getById(id) {
    const [rows] = await db.query("SELECT * FROM general WHERE g_id = ?", [id]);
    return rows[0];
  },

  async update(id, data) {
    const sql = `
      UPDATE general SET 
      g_q1=?, g_q2=?, g_q3=?, g_q4=?, g_q5=?, g_q6=?, g_q7=?,
      g_name=?, g_mobile=? 
      WHERE g_id=?
    `;
    const [result] = await db.query(sql, [
      data.g_q1,
      data.g_q2,
      data.g_q3,
      data.g_q4,
      data.g_q5,
      data.g_q6,
      data.g_q7,
      data.g_name,
      data.g_mobile,
      id
    ]);
    return result;
  },

  async delete(id) {
    const [result] = await db.query("DELETE FROM general WHERE g_id = ?", [id]);
    return result;
  }
};

export default General;
