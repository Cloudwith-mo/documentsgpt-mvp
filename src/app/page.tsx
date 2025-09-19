import { LoginButton } from "@/components/LoginButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900">DocumentsGPT</h1>
          <p className="mt-2 text-gray-600">AI-powered document analysis</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow">
          <LoginButton />
        </div>
      </div>
    </div>
  );
}