import { NextRequest, NextResponse } from "next/server";

const colleges = [
  {
    id: 1,
    name: "NIT Calicut",
    location: "Kerala",
    fees: "1.5L",
    rating: 4.7,
    courses: ["CSE", "ECE"],
    placements: "90%",
  },
  {
    id: 2,
    name: "IIT Madras",
    location: "Tamil Nadu",
    fees: "2L",
    rating: 4.9,
    courses: ["CSE", "ME"],
    placements: "95%",
  },
  {
    id: 3,
    name: "CUSAT",
    location: "Kerala",
    fees: "80K",
    rating: 4.2,
    courses: ["CSE", "IT"],
    placements: "85%",
  },
];

export async function GET(req: NextRequest, { params }: any) {
  const id = Number(params.id);

  const college = colleges.find((c) => c.id === id);

  if (!college) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(college);
}