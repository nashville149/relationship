import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { user, sessionId, idea, duration } = body;

    if (!user || !sessionId || !idea || typeof duration !== 'number') {
      return new Response(JSON.stringify({ success: false, error: 'Missing or invalid fields' }), { status: 400 });
    }

    const existing = await prisma.cooldown.findFirst({
      where: { user, sessionId },
    });

    if (existing) {
      await prisma.cooldown.update({
        where: { id: existing.id },
        data: { idea, duration },
      });
    } else {
      await prisma.cooldown.create({
        data: { user, sessionId, idea, duration },
      });
    }

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    console.error('Error saving cooldown:', err);
    return new Response(JSON.stringify({ success: false, error: 'Internal server error' }), { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get('sessionId');
    if (!sessionId) {
      return new Response(JSON.stringify({ success: false, error: 'Missing sessionId' }), { status: 400 });
    }

    const cooldowns = await prisma.cooldown.findMany({
      where: { sessionId },
      orderBy: { createdAt: 'asc' },
    });

    return new Response(JSON.stringify({ success: true, cooldowns }), { status: 200 });
  } catch (err) {
    console.error('Error fetching cooldowns:', err);
    return new Response(JSON.stringify({ success: false, error: 'Internal server error' }), { status: 500 });
  }
}
