import { NextResponse } from "next/server";

/**
 * Healthcheck para despliegue y monitoreo básico.
 * @returns {Promise<NextResponse<{ status: string; timestamp: string }>>}
 */
export async function GET() {
  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
}
