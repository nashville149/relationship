import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { user, sessionId, conflict, thoughts, resolution } = body;

    if (!user || !sessionId || !conflict || !thoughts) {
      return Response.json({ success: false, error: 'Missing required fields.' }, { status: 400 });
    }

    // Check if reflection exists
    const existingReflection = await prisma.reflection.findFirst({
      where: { user, sessionId },
    });

    if (existingReflection) {
      // Update existing
      await prisma.reflection.update({
        where: { id: existingReflection.id },
        data: { conflict, thoughts, resolution },
      });
    } else {
      // Create new
      await prisma.reflection.create({
        data: { user, sessionId, conflict, thoughts, resolution },
      });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error('Error saving reflection:', error);
    return Response.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return Response.json({ success: false, error: 'Missing sessionId' }, { status: 400 });
    }

    const reflections = await prisma.reflection.findMany({
      where: { sessionId },
      orderBy: { createdAt: 'asc' },
    });

    return Response.json({ success: true, reflections });
  } catch (error) {
    console.error('Error fetching reflections:', error);
    return Response.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
