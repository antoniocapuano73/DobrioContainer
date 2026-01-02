
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { targetUrl, userNameOrEmail, password } = body;

        if (!targetUrl) {
            return NextResponse.json(
                { message: "API Base URL is required" },
                { status: 400 }
            );
        }

        const cleanUrl = targetUrl.replace(/\/$/, "");
        const externalApiUrl = `${cleanUrl}/api/auth/login`;

        console.log(`Proxying login to: ${externalApiUrl}`);

        const response = await fetch(externalApiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ userNameOrEmail, password }),
        });

        // Get the response body from the external API
        const data = await response.json();

        // Forward the status and data
        return NextResponse.json(data, { status: response.status });

    } catch (error: any) {
        console.error("Proxy error:", error);
        return NextResponse.json(
            { message: error.message || "Internal Server Error" },
            { status: 500 }
        );
    }
}
