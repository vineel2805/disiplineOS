import { redirect } from 'next/navigation';

export default function HomePage() {
  // Redirect to dashboard immediately (no auth required)
  redirect('/dashboard');
}
