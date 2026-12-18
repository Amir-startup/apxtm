import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { DEFAULT_APEX_DATA } from "@/lib/default-data";
import { ApexTeamData } from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "apex-team.json");

async function readTeamData(): Promise<ApexTeamData> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as ApexTeamData;
    return {
      ...DEFAULT_APEX_DATA,
      ...parsed,
    };
  } catch {
    return DEFAULT_APEX_DATA;
  }
}

export async function GET() {
  const data = await readTeamData();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ApexTeamData;
    if (!body || !Array.isArray(body.mainRoster) || !Array.isArray(body.academyRoster)) {
      return NextResponse.json({ error: "Invalid team data payload" }, { status: 400 });
    }
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(body, null, 2), "utf-8");
    return NextResponse.json({ ok: true, data: body });
  } catch (err) {
    console.error("Failed to save team data:", err);
    return NextResponse.json({ error: "Failed to save team data" }, { status: 500 });
  }
}
