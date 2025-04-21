class UsersController < ApplicationController
  allow_unauthenticated_access only: %i[new create]

  # Render empty signup form
  def new
    render inertia: "Auth/SignUp", props: { errors: {} }
  end

  # Process signup; on success, auto-login and redirect, else re-render with errors
  def create
    @user = User.new(user_params)
    if @user.save
      start_new_session_for(@user)
      redirect_to after_authentication_url
    else
      render inertia: "Auth/SignUp",
             props: { errors: @user.errors.to_hash(full_messages: true) },
             status: :unprocessable_entity
    end
  end

  private

  def user_params
    params.require(:user).permit(:email_address, :password, :password_confirmation)
  end
end
