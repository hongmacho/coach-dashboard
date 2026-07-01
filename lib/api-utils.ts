import { NextRequest, NextResponse } from "next/server";

const DEFAULT_USER_ID = "default-user-id";

export interface ApiErrorOptions {
  status?: number;
  message?: string;
}

export function getCurrentUserId(request: NextRequest): string {
  // For MVP, use a default user ID. In production, extract from session/JWT
  return DEFAULT_USER_ID;
}

export function successResponse<T = unknown>(data: T, status = 200) {
  return NextResponse.json(
    {
      success: true,
      data,
    },
    { status }
  );
}

export function errorResponse(error: unknown, options: ApiErrorOptions = {}) {
  const status = options.status || 500;
  const message = options.message || getErrorMessage(error);

  return NextResponse.json(
    {
      success: false,
      error: message,
    },
    { status }
  );
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === "string") {
    return error;
  }
  return "알 수 없는 오류가 발생했습니다";
}

export async function validateRequestBody<T>(request: NextRequest, validator?: (data: unknown) => T): Promise<T | null> {
  try {
    const body = await request.json();
    return validator ? validator(body) : (body as T);
  } catch (error) {
    return null;
  }
}
