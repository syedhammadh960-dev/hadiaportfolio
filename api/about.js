import { db } from "./db.js";

export default async function handler(req, res) {
  try {
    const [rows] = await db.query("SELECT content FROM about LIMIT 1");
    res.status(200).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
