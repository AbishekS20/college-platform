import { NextResponse } from "next/server";

/* MOCK DATABASE (replace with Prisma later) */
let colleges = [
  {
    id: 1,
    name: "NIT Calicut",
    location: "Kerala",
    fees: "1.5L",
    rating: 4.7,
  },
  {
    id: 2,
    name: "IIT Madras",
    location: "Chennai",
    fees: "2L",
    rating: 4.9,
  },
];

/* GET ALL COLLEGES */
export async function GET() {
  return NextResponse.json(colleges);
}

/* ADD NEW COLLEGE */
export async function POST(req: Request) {
  const body = await req.json();

  const newCollege = {
    id: Date.now(),
    ...body,
  };

  colleges.push(newCollege);

  return NextResponse.json(newCollege);
}