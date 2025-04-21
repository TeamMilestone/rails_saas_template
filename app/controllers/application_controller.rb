class ApplicationController < ActionController::Base
  include Authentication
  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern

  # --------------------------------------------------------------------
  # 1) Resume the session and expose Current.user
  # --------------------------------------------------------------------
  before_action :resume_session       # from Authentication concern
  # (Authentication#resume_session will set Current.session,
  #  and `delegate :user, to: :session` in Current makes Current.user work.)

  # --------------------------------------------------------------------
  # 2) Share `Current.user` with every Inertia page
  # --------------------------------------------------------------------
  inertia_share auth:
    if Current.user
      {
        user: {
          id:            Current.user.id,
          email_address: Current.user.email_address
        }
      }
    else
      { user: nil }
    end
end
