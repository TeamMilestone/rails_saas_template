import { Head, useForm } from '@inertiajs/react'
import { FormEvent } from 'react'
import { FormField } from '../../components/Auth/FormField'
import Layout from '../../components/Layout'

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
		<Layout>
			<Head title="Sign up" />
			<div className="card w-full max-w-md mx-auto mt-12 bg-base-100 shadow-lg">
				<div className="card-body">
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
						<button
							type="submit"
							className="btn btn-accent btn-block"
							disabled={form.processing}
						>{form.processing ? "Signing up…" : "Sign up"}</button>
					</form>
				</div>
			</div>
		</Layout>
	)
}
