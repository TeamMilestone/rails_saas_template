import { Head, useForm } from '@inertiajs/react'
import { FormEvent } from 'react'
import { FormField } from '../../components/Auth/FormField'

export default function SignIn({ errors }: { errors: Record<string,string[]> }) {
  const form = useForm({
    email_address: '',
    password: ''
  })

  function submit(e: FormEvent) {
    e.preventDefault()
    form.post('/session', { onSuccess: () => {} })
  }

  return (
    <>
      <Head title="Sign in" />
      <form onSubmit={submit} className="space-y-4">
        <FormField
          label="Email"
          type="email"
          name="email_address"
          value={form.data.email_address}
          onChange={(value) => form.setData('email_address', value)}
          error={errors.email_address?.[0]}
        />
        <FormField
          label="Password"
          type="password"
          name="password"
          value={form.data.password}
          onChange={(value) => form.setData('password', value)}
          error={errors.password?.[0] || errors.credentials?.[0]}
        />
        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={form.processing}
        >{form.processing ? "Signing in…" : "Sign in"}</button>
      </form>
    </>
  )
}
