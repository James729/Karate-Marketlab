import Dexie, { type Table } from 'dexie';

export interface Lead {
  id?: number;
  name: string;
  email: string;
  phone: string;
  whatsapp: string;
  source: string;
  school?: string;
  notes?: string;
  status: 'new' | 'contacted' | 'nurturing' | 'converted' | 'lost';
  createdAt: number;
}

export interface Goal {
  id?: number;
  type: 'offline_students' | 'online_students' | 'revenue' | 'privates';
  target: number;
  current: number;
  label: string;
}

export interface Setting {
  id?: string;
  key: string;
  value: string;
}

export class MarketlabDB extends Dexie {
  leads!: Table<Lead>;
  goals!: Table<Goal>;
  settings!: Table<Setting>;

  constructor() {
    super('MarketlabDB');
    this.version(1).stores({
      leads: '++id, name, email, status, source',
      goals: '++id, type',
      settings: 'key'
    });
  }
}

export const db = new MarketlabDB();

// Initialize default goals if empty
export const initDefaults = async () => {
  const goalCount = await db.goals.count();
  if (goalCount === 0) {
    await db.goals.bulkAdd([
      { type: 'offline_students', target: 500, current: 0, label: 'Offline Dojo Students' },
      { type: 'online_students', target: 5000, current: 0, label: 'Online Course Students' },
      { type: 'revenue', target: 100000, current: 0, label: 'Monthly Revenue (R)' },
      { type: 'privates', target: 100, current: 0, label: '1-on-1 Privates' }
    ]);
  }
};