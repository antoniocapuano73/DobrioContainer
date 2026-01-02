
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { targetUrl } = body;
        const authHeader = request.headers.get("authorization");

        if (!targetUrl) {
            return NextResponse.json(
                { message: "API Base URL is required" },
                { status: 400 }
            );
        }

        const cleanUrl = targetUrl.replace(/\/$/, "");
        const externalApiUrl = `${cleanUrl}/api/auth/logout`;

        const response = await fetch(externalApiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                ...(authHeader ? { "Authorization": authHeader } : {}),
            }
        });

        // Forward strict status, some logout APIs might return 204 No Content
        if (response.status === 204) {
            return new NextResponse(null, { status: 204 });
        }

        const text = await response.text();
        return new NextResponse(text, { status: response.status });

    } catch (error: any) {
        console.error("Proxy logout error:", error);
        return NextResponse.json(
            { message: error.message || "Internal Server Error" },
            { status: 500 }
        );
    }
}
