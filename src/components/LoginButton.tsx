"use client";

export function LoginButton() {
  const handleLogin = () => {
    window.location.href = `https://documentsgpt-auth-12345.auth.us-east-1.amazoncognito.com/oauth2/authorize?client_id=4uss7sr8ek6se99q0kt2v937lc&response_type=code&scope=openid+email+profile&redirect_uri=${encodeURIComponent(window.location.origin + '/auth/callback')}`;
  };

  return (
    <button
      onClick={handleLogin}
      className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
    >
      Sign In with Cognito
    </button>
  );
}