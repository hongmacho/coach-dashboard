import { classRepository } from "@/lib/repository/classes";
import { NextRequest, NextResponse } from "next/server";

const DEFAULT_USER_ID = "default-user-id";

export async function GET(request: NextRequest) {
  try {
    const classes = await classRepository.findAll(DEFAULT_USER_ID);
    return NextResponse.json(classes);
  } catch (error) {
    console.error("Error fetching classes:", error);
    return NextResponse.json(
      { error: "Failed to fetch classes" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const cls = await classRepository.create(DEFAULT_USER_ID, body);
    return NextResponse.json(cls, { status: 201 });
  } catch (error) {
    console.error("Error creating class:", error);
    return NextResponse.json(
      { error: "Failed to create class" },
      { status: 500 }
    );
  }
}
