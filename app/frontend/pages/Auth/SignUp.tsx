import { Head, useForm } from '@inertiajs/react'
import { FormEvent } from 'react'
import { FormField } from '../../components/Auth/FormField'

export default function SignUp({ errors }: { errors: Record<string, string[]> }) {
	const form = useForm({
		email_address: '',
		password: '',
		password_confirmation: ''
	})

	function submit(e: FormEvent) {
		e.preventDefault()
		form.transform(data => ({
			user: data,
			...data,
		}))
		form.post('/users', {
			// wrap the form data in `user` to match params.require(:user)
			data: { user: form.data },
			onSuccess: () => { }
		})
	}

	return (
		<>
			<Head title="Sign up" />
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
					error={errors.password?.[0]}
				/>
				<FormField
					label="Confirm Password"
					type="password"
					name="password_confirmation"
					value={form.data.password_confirmation}
					onChange={(value) => form.setData('password_confirmation', value)}
					error={errors.password_confirmation?.[0]}
				/>
				<button disabled={form.processing} className="btn btn-success">
					{form.processing ? 'Signing up…' : 'Create account'}
				</button>
			</form>
		</>
	)
}
