import { NextRequest, NextResponse } from 'next/server';
import { getGalleryImages, addGalleryImage, deleteGalleryImage } from '@/lib/db';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET() {
  const images = await getGalleryImages();
  return NextResponse.json(images);
}

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get('file') as File;
  const title = formData.get('title') as string;
  const category = formData.get('category') as string;
  const description = formData.get('description') as string;

  if (!file) {
    return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadDir = path.join(process.cwd(), 'public/images/gallery');
  try {
    await fs.access(uploadDir);
  } catch {
    await fs.mkdir(uploadDir, { recursive: true });
  }

  const ext = file.name.split('.').pop();
  const filename = `${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;
  const filepath = path.join(uploadDir, filename);
  await fs.writeFile(filepath, buffer);

  const image = {
    id: crypto.randomUUID(),
    src: `/images/gallery/${filename}`,
    title,
    category,
    description: description || '',
    createdAt: new Date().toISOString(),
  };

  await addGalleryImage(image);
  return NextResponse.json({ success: true, image });
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  await deleteGalleryImage(id);
  return NextResponse.json({ success: true });
}
