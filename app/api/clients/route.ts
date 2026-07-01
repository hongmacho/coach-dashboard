import { clientRepository } from "@/lib/repository/clients";
import { NextRequest, NextResponse } from "next/server";

const DEFAULT_USER_ID = "default-user-id";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") as "active" | "inactive" | null;

    let clients;
    if (status) {
      clients = await clientRepository.findAll(DEFAULT_USER_ID, status);
    } else {
      clients = await clientRepository.findAll(DEFAULT_USER_ID);
    }

    return NextResponse.json(clients);
  } catch (error) {
    console.error("Error fetching clients:", error);
    return NextResponse.json(
      { error: "Failed to fetch clients" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const client = await clientRepository.create(DEFAULT_USER_ID, body);
    return NextResponse.json(client, { status: 201 });
  } catch (error) {
    console.error("Error creating client:", error);
    return NextResponse.json(
      { error: "Failed to create client" },
      { status: 500 }
    );
  }
}
