import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

// Initialize the Prisma client once globally.
const prisma = new PrismaClient();

// This API route handles GET requests to the /api/calendar endpoint.
export async function GET(request: Request) {
  try {
    // Fetch all reflections from the database, ordered by creation date.
    // This query is based on the 'Reflection' model in your Prisma schema.
    const reflections = await prisma.reflection.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Return the fetched data as a JSON response.
    return NextResponse.json({ success: true, reflections });
  } catch (error) {
    console.error('Error fetching reflections from Prisma:', error);
    // If an error occurs, return an error message to the client.
    return NextResponse.json({ success: false, error: 'Failed to fetch reflections' }, { status: 500 });
  }
}
