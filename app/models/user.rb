class User < ApplicationRecord
  has_secure_password
  has_many :sessions, dependent: :destroy

  normalizes :email_address, with: ->(e) { e.strip.downcase }

  # Ensure email is present, unique, and properly formatted
  validates :email_address,
            presence: true,
            uniqueness: true,
            format: { with: URI::MailTo::EMAIL_REGEXP }

  # Enforce a minimum password length when provided
  validates :password,
            length: { minimum: 8 },
            if: -> { password.present? }
end
