import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  // Forward to API Gateway
  const formData = await request.formData();
  
  const response = await fetch('https://29gow7zrfl.execute-api.us-east-1.amazonaws.com/api/upload/create', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      filename: (formData.get('file') as File)?.name,
      type: (formData.get('file') as File)?.type
    })
  });
  
  const data = await response.json();
  return NextResponse.json(data);
}