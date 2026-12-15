import { redirect } from 'next/navigation';

// The admin host has nothing at its root; pages keep their /admin prefix
export default function Home() {
    redirect('/admin');
}
