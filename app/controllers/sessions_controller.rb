class SessionsController < ApplicationController
  allow_unauthenticated_access only: %i[new create]

  # Render empty signin form
  def new
    render inertia: "Auth/SignIn", props: { errors: {} }
  end

  # Authenticate credentials, start session or re-render with error
  def create
    if user = User.authenticate_by(params.permit(:email_address, :password))
      start_new_session_for(user)
      redirect_to after_authentication_url
    else
      render inertia: "Auth/SignIn",
             props: { errors: { credentials: ["Invalid email or password"] } },
             status: :unprocessable_entity
    end
  end

  # Sign out
  def destroy
    terminate_session
    redirect_to new_session_path
  end
end
