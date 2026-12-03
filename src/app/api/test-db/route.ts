import { NextResponse } from "next/server";
import clientPromise from "../../(website)/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    await client.db("SocialMediaIntelligence").command({ ping: 1 });

    return NextResponse.json({
      success: true,
      message: "MongoDB connected successfully!",
    });
  } catch (error) {
    console.error("MongoDB connection error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "MongoDB connection failed. Check your configuration.",
      },
      { status: 500 }
    );
  }
}