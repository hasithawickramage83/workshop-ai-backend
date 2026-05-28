import { prisma } from "../config/db.js";

// CREATE PART
export const createPart = async (req, res) => {
  try {
    const { name } = req.body;

    const part = await prisma.part.create({
      data: { name }
    });

    res.json(part);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE STOCK
export const updateStock = async (req, res) => {
  try {
    const { partId, quantity, price } = req.body;

    const stock = await prisma.stock.upsert({
      where: { partId },
      update: { quantity, price },
      create: { partId, quantity, price }
    });

    res.json(stock);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// Delete Part
export const deletePart = async (req, res) => {
  try {
    const { id } = req.params;

    const part = await prisma.part.update({
      where: { id },
      data: {
        activeStatus: 0
      }
    });

    res.json({
      message: "Part marked as inactive",
      part
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL INVENTORY
export const getInventory = async (req, res) => {
  try {
    const data = await prisma.stock.findMany({
      include: { part: true }
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};