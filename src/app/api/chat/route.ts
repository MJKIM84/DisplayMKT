import { NextRequest, NextResponse } from 'next/server';
import { getChatMessages, addChatMessage } from '@/lib/db';

export async function GET() {
  const messages = await getChatMessages();
  return NextResponse.json(messages);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const message = {
    id: crypto.randomUUID(),
    sender: body.sender || 'user',
    message: body.message,
    createdAt: new Date().toISOString(),
  };
  await addChatMessage(message);
  return NextResponse.json({ success: true, message });
}
