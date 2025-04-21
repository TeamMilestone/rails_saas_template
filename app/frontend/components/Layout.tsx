import React, { ReactNode } from 'react';
import { usePage, Link, useForm } from '@inertiajs/react';

interface User {
  email_address: string;
}

interface Props {
  currentUser?: User;
  children: ReactNode;
}

function SignOutButton() {
  const form = useForm();
  function handleSignOut() {
    form.delete('/session');
  }
  
  return (
    <button 
      onClick={handleSignOut} 
      className="btn btn-ghost w-full text-left"
      disabled={form.processing}
    >
      {form.processing ? 'Signing out...' : 'Sign out'}
    </button>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const { currentUser } = usePage<Props>().props;

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="navbar bg-base-200">
        <div className="flex-1">
          <Link href="/" className="btn btn-ghost text-xl">MyApp</Link>
        </div>
        <div className="flex-none">
          {currentUser ? (
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost">
                Hello, {currentUser.email_address}
              </label>
              <ul tabIndex={0} className="menu dropdown-content z-[1] p-2 shadow bg-base-100 rounded-box w-52 mt-4">
                <li>
                  <SignOutButton />
                </li>
              </ul>
            </div>
          ) : (
            <ul className="menu menu-horizontal px-1">
              <li>
                <Link href="/session/new" className="btn btn-ghost">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/users/new" className="btn btn-ghost">
                  Sign up
                </Link>
              </li>
            </ul>
          )}
        </div>
      </nav>
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
