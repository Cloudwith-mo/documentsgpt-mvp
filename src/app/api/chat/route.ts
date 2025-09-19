import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  const { question } = await request.json();
  
  // Call streaming endpoint
  const response = await fetch('https://d1tgp2h3xoy9iq.cloudfront.net/api/stream', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      messages: [
        { role: 'user', content: question }
      ],
      model: 'gpt-4o'
    })
  });
  
  // For MVP, just return the full response (not streaming)
  const text = await response.text();
  const lines = text.split('\n').filter(line => line.startsWith('data: '));
  const lastData = lines[lines.length - 1];
  
  if (lastData) {
    try {
      const data = JSON.parse(lastData.replace('data: ', ''));
      return NextResponse.json({ answer: data.delta || 'No response' });
    } catch {
      return NextResponse.json({ answer: 'Processing complete' });
    }
  }
  
  return NextResponse.json({ answer: 'No response received' });
}