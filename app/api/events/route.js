import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  const events = await prisma.event.findMany({
    orderBy: { date: 'asc' },
  });
  return new Response(JSON.stringify(events), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function POST(request) {
  const data = await request.json();
  const { title, date, reminder } = data;

  if (!title || !date) {
    return new Response(
      JSON.stringify({ error: 'Title and date are required' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const event = await prisma.event.create({
    data: {
      title,
      date: new Date(date),
      reminder: reminder ? new Date(reminder) : null,
    },
  });

  return new Response(JSON.stringify(event), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function PUT(request) {
  const data = await request.json();
  const { id, title, date, reminder } = data;

  if (!id || !title || !date) {
    return new Response(
      JSON.stringify({ error: 'ID, title and date are required' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const event = await prisma.event.update({
    where: { id: Number(id) },
    data: {
      title,
      date: new Date(date),
      reminder: reminder ? new Date(reminder) : null,
    },
  });

  return new Response(JSON.stringify(event), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function DELETE(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return new Response(
      JSON.stringify({ error: 'ID is required' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  await prisma.event.delete({
    where: { id: Number(id) },
  });

  return new Response(null, { status: 204 });
}
