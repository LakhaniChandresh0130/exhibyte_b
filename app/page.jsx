import { redirect } from 'next/navigation';
import { DEFAULT_PROJECT_ID } from '@/lib/types';

export default function HomePage() {
  redirect(`/projects/${DEFAULT_PROJECT_ID}`);
}
