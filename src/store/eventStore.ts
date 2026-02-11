import { v4 as uuid } from "uuid";
import { Mutex } from "../utils/lock";

export interface Row {
  name: string;
  totalSeats: number;
  booked: number;
}

export interface Section {
  name: string;
  rows: Row[];
}

export interface Event {
  id: string;
  name: string;
  date: string;
  sections: Section[];
}

const events: Event[] = [];
const locks: Record<string, Mutex> = {};

export const EventStore = {

  create(data: Omit<Event, "id">) {
    const event: Event = {
      id: uuid(),
      ...data,
      sections: data.sections.map(s => ({
        ...s,
        rows: s.rows.map(r => ({
          ...r,
          booked: 0
        }))
      }))
    };

    events.push(event);
    locks[event.id] = new Mutex();
    return event;
  },

  getAll() {
    return events.map(e => ({
      id: e.id,
      name: e.name,
      date: e.date
    }));
  },

  find(id: string) {
    return events.find(e => e.id === id);
  },

  getLock(id: string) {
    return locks[id];
  }
};
