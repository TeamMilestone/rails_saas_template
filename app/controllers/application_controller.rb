class ApplicationController < ActionController::Base
  include Authentication
  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern

  before_action do
    inertia_share auth: {
      user: Current.user&.slice(:id, :email_address)
    }
  end
end
