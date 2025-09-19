import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { code } = await request.json();
  
  // Exchange code for tokens with Cognito
  const tokenResponse = await fetch('https://documentsgpt-auth-12345.auth.us-east-1.amazoncognito.com/oauth2/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: '4uss7sr8ek6se99q0kt2v937lc',
      code,
      redirect_uri: `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/auth/callback`
    })
  });
  
  const tokens = await tokenResponse.json();
  
  if (tokens.id_token) {
    return NextResponse.json({ token: tokens.id_token });
  }
  
  return NextResponse.json({ error: 'Failed to get token' }, { status: 400 });
}