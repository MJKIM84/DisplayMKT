import { promises as fs } from 'fs';
import path from 'path';
import { GalleryImage, ContactMessage, ChatMessage } from './store';

const DATA_DIR = path.join(process.cwd(), 'data');

async function ensureDir() {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

async function readJSON<T>(filename: string): Promise<T[]> {
  await ensureDir();
  const filePath = path.join(DATA_DIR, filename);
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeJSON<T>(filename: string, data: T[]): Promise<void> {
  await ensureDir();
  const filePath = path.join(DATA_DIR, filename);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

// Gallery
export async function getGalleryImages(): Promise<GalleryImage[]> {
  return readJSON<GalleryImage>('gallery.json');
}

export async function addGalleryImage(image: GalleryImage): Promise<void> {
  const images = await getGalleryImages();
  images.unshift(image);
  await writeJSON('gallery.json', images);
}

export async function deleteGalleryImage(id: string): Promise<void> {
  const images = await getGalleryImages();
  await writeJSON('gallery.json', images.filter(img => img.id !== id));
}

// Contact Messages
export async function getContactMessages(): Promise<ContactMessage[]> {
  return readJSON<ContactMessage>('contacts.json');
}

export async function addContactMessage(msg: ContactMessage): Promise<void> {
  const messages = await getContactMessages();
  messages.unshift(msg);
  await writeJSON('contacts.json', messages);
}

export async function markMessageRead(id: string): Promise<void> {
  const messages = await getContactMessages();
  const updated = messages.map(m => m.id === id ? { ...m, read: true } : m);
  await writeJSON('contacts.json', updated);
}

export async function deleteContactMessage(id: string): Promise<void> {
  const messages = await getContactMessages();
  await writeJSON('contacts.json', messages.filter(m => m.id !== id));
}

// Chat
export async function getChatMessages(): Promise<ChatMessage[]> {
  return readJSON<ChatMessage>('chat.json');
}

export async function addChatMessage(msg: ChatMessage): Promise<void> {
  const messages = await getChatMessages();
  messages.push(msg);
  await writeJSON('chat.json', messages);
}
