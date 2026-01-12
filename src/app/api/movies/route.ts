import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = Math.min(parseInt(searchParams.get("limit") || "10"), 100);

    const client = await clientPromise;
    const db = client.db("sample_mflix");

    const movies = await db
      .collection("movies")
      .find({})
      .limit(limit)
      .project({
        _id: 1,
        title: 1,
        year: 1,
        plot: 1,
        genres: 1,
        poster: 1,
        imdb: 1,
        runtime: 1,
      })
      .toArray();

    return NextResponse.json({
      success: true,
      count: movies.length,
      data: movies,
    });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch movies" },
      { status: 500 }
    );
  }
}
