Create an online dating application with a subscription model. The application must enforce an age limit of 18+ and support English language only.

Features:
1. User Authentication: Secure registration and login.
2. Profile Management: Users can create and manage profiles, including age verification (>18) and language setting (English).
3. Matching: Implement a basic matching algorithm.
4. Messaging: Enable real-time chat between matched users.
5. Subscription: Define different subscription tiers with associated benefits.
6. Payment Integration: Integrate a payment gateway for subscription purchases.

Agent Responsibilities:
- frontend_engineer: Develop all user-facing interfaces, components, and user flows. This includes the landing page, registration/login forms, profile setup, matching interface, chat UI, and subscription/payment pages. Force the use of `generate_images_bulk` before writing any files.
- supabase_engineer: Set up the Supabase database schema for users, profiles, subscriptions, and messages. Implement authentication, backend logic, and edge functions for subscription management, payment processing, and potentially matching logic. Ensure database migrations and edge function deployments are handled.

Validation:
- The `validate_build` tool will be called at the end to verify the entire implementation.