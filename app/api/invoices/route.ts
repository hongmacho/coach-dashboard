import { invoiceRepository } from "@/lib/repository/invoices";
import { clientRepository } from "@/lib/repository/clients";
import { NextRequest, NextResponse } from "next/server";

const DEFAULT_USER_ID = "default-user-id";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") as "paid" | "unpaid" | null;

    let invoices;
    if (status) {
      invoices = await invoiceRepository.findByStatus(status);
    } else {
      invoices = await invoiceRepository.findAll();
    }

    // Enrich with client names
    const clients = await clientRepository.findAll(DEFAULT_USER_ID);
    const clientMap = new Map(clients.map((c) => [c.id, c.name]));

    const enrichedInvoices = invoices.map((inv) => ({
      ...inv,
      clientName: clientMap.get(inv.clientId),
    }));

    return NextResponse.json(enrichedInvoices);
  } catch (error) {
    console.error("Error fetching invoices:", error);
    return NextResponse.json(
      { error: "Failed to fetch invoices" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const invoice = await invoiceRepository.create(body.clientId, body);
    return NextResponse.json(invoice, { status: 201 });
  } catch (error) {
    console.error("Error creating invoice:", error);
    return NextResponse.json(
      { error: "Failed to create invoice" },
      { status: 500 }
    );
  }
}
