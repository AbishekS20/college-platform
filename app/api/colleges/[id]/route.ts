import { NextResponse } from "next/server";

const colleges = [
  {
    id: 1,
    name: "NIT Calicut",
    location: "Kerala",
    fees: "1.5L",
    rating: 4.7,
    courses: ["CSE", "ECE", "ME"],
    placements: "14 LPA",
  },
  {
    id: 2,
    name: "IIT Madras",
    location: "Chennai",
    fees: "2L",
    rating: 4.9,
    courses: ["CSE", "EE"],
    placements: "20 LPA",
  },
];

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const college = colleges.find((c) => c.id === Number(params.id));

  if (!college) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(college);
}