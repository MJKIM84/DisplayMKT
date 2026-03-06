import { NextRequest, NextResponse } from 'next/server';
import { addContactMessage, getContactMessages, markMessageRead, deleteContactMessage } from '@/lib/db';

export async function GET() {
  const messages = await getContactMessages();
  return NextResponse.json(messages);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const message = {
    id: crypto.randomUUID(),
    name: body.name,
    email: body.email,
    phone: body.phone || '',
    company: body.company || '',
    message: body.message,
    type: body.type || 'general',
    createdAt: new Date().toISOString(),
    read: false,
  };
  await addContactMessage(message);
  return NextResponse.json({ success: true, id: message.id });
}

export async function PATCH(req: NextRequest) {
  const { id } = await req.json();
  await markMessageRead(id);
  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  await deleteContactMessage(id);
  return NextResponse.json({ success: true });
}
