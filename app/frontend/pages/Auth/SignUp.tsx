import { Head, useForm } from '@inertiajs/react'
import { FormEvent } from 'react'

export default function SignUp({ errors }: { errors: Record<string,string[]> }) {
  const form = useForm({
    email_address: '',
    password: '',
    password_confirmation: ''
  })

  function submit(e: FormEvent) {
    e.preventDefault()
    form.post('/users', { onSuccess: () => {} })
  }

  return (
    <>
      <Head title="Sign up" />
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label>Email</label>
          <input
            type="email"
            value={form.data.email_address}
            onChange={e => form.setData('email_address', e.currentTarget.value)}
            required
            className="block w-full"
          />
          {errors.email_address && <p className="text-red-600">{errors.email_address[0]}</p>}
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            value={form.data.password}
            onChange={e => form.setData('password', e.currentTarget.value)}
            required
            className="block w-full"
          />
          {errors.password && <p className="text-red-600">{errors.password[0]}</p>}
        </div>
        <div>
          <label>Confirm Password</label>
          <input
            type="password"
            value={form.data.password_confirmation}
            onChange={e => form.setData('password_confirmation', e.currentTarget.value)}
            required
            className="block w-full"
          />
          {errors.password_confirmation && <p className="text-red-600">{errors.password_confirmation[0]}</p>}
        </div>
        <button disabled={form.processing} className="px-4 py-2 bg-green-600 text-white">
          {form.processing ? 'Signing up…' : 'Create account'}
        </button>
      </form>
    </>
  )
}
