import { Request, Response } from "express";
import { EventStore } from "../store/eventStore";

export const createEvent = (req: Request, res: Response) => {
  const { name, date, sections } = req.body;

  if (!name || !date || !sections)
    return res.status(400).json({ message: "Invalid payload" });

  const event = EventStore.create({ name, date, sections });
  res.json(event);
};

export const getEvents = (_: Request, res: Response) => {
  res.json(EventStore.getAll());
};

// ✅ typed params
export const availability = (
  req: Request<{ id: string }>,
  res: Response
) => {
  const event = EventStore.find(req.params.id);

  if (!event)
    return res.status(404).json({ message: "Event not found" });

  res.json(event.sections);
};

// ✅ typed params
export const purchase = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  const { sectionName, rowName, quantity } = req.body;

  const event = EventStore.find(req.params.id);
  if (!event)
    return res.status(404).json({ message: "Event not found" });

  const mutex = EventStore.getLock(event.id);
  const unlock = await mutex.lock();

  try {
    const section = event.sections.find(s => s.name === sectionName);
    if (!section)
      return res.status(404).json({ message: "Section not found" });

    const row = section.rows.find(r => r.name === rowName);
    if (!row)
      return res.status(404).json({ message: "Row not found" });

    const available = row.totalSeats - row.booked;

    if (available < quantity)
      return res.status(400).json({ message: "Not enough seats" });

    row.booked += quantity;

    res.json({
      message: "Booking successful",
      groupDiscount: quantity >= 4
    });

  } finally {
    unlock();
  }
};
