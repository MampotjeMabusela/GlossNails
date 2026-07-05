import fs from "fs/promises";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");

export type EnquiryType = "booking" | "contact";

export interface EnquiryRecord {
  id: string;
  type: EnquiryType;
  data: Record<string, unknown>;
  timestamp: string;
  ip?: string;
}

async function ensureDataDir(): Promise<void> {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

export async function logEnquiry(
  type: EnquiryType,
  data: Record<string, unknown>,
  ip?: string
): Promise<void> {
  await ensureDataDir();

  let records: EnquiryRecord[] = [];
  try {
    const content = await fs.readFile(ENQUIRIES_FILE, "utf-8");
    records = JSON.parse(content) as EnquiryRecord[];
  } catch {
    records = [];
  }

  const record: EnquiryRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    type,
    data,
    timestamp: new Date().toISOString(),
    ip,
  };

  records.push(record);
  await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(records, null, 2), "utf-8");
}
