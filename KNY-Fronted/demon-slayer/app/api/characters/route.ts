import { readCharacters } from '@/lib/data';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const publishedOnly = searchParams.get('published') === 'true';
    
    const characters = await readCharacters();
    
    let filtered = characters;
    if (publishedOnly) {
      filtered = characters.filter((c) => c.status === 'published');
    }
    
    return NextResponse.json({ characters: filtered });
  } catch (error) {
    console.error('Failed to fetch characters:', error);
    return NextResponse.json({ characters: [] }, { status: 500 });
  }
}