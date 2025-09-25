import { NextResponse } from "next/server"; // Utility to create HTTP responses in Next.js API routes

// POST handler for generating a Monite API token
export async function POST() {
  // Load configuration from environment variables (with defaults for base URL & version)
  const base = process.env.MONITE_API_BASE || "https://api.sandbox.monite.com/v1";
  const version = process.env.MONITE_API_VERSION || "2024-05-25";
  const clientId = process.env.MONITE_CLIENT_ID;
  const clientSecret = process.env.MONITE_CLIENT_SECRET;
  const entityUserId = process.env.MONITE_ENTITY_USER_ID;

  // Validate required environment variables
  if (!clientId || !clientSecret || !entityUserId) {
    return NextResponse.json(
      { error: "Missing Monite env vars" }, // Error message
      { status: 400 } // Bad Request
    );
  }

  // Request token from Monite API
  const resp = await fetch(`${base}/auth/token`, {
    method: "POST",
    headers: {
      "content-type": "application/json", // Tell API we're sending JSON
      "x-monite-version": version, // Specify API version
    },
    body: JSON.stringify({
      grant_type: "entity_user", // Grant type for entity user authentication
      client_id: clientId,
      client_secret: clientSecret,
      entity_user_id: entityUserId,
    }),
    cache: "no-store", // Ensure token request is never cached
  });

  // Handle token request failure
  if (!resp.ok) {
    const text = await resp.text(); // Get raw response text for debugging
    return NextResponse.json(
      { error: "Token request failed", details: text }, // Include error details
      { status: 400 }
    );
  }

  // Parse successful token response
  const data = await resp.json();
  console.log("Token request successful", data); // Debug log
  return NextResponse.json(data); // Return token payload to client
}
