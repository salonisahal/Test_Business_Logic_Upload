# Test IPA Bussiness Logic — Screens & Navigation

## How to run
cd /home/hewlett/projects/frontendX_backend_merged/frontend_runs/run_754b8b96_20260709_085936/project
npm install && npx expo start
# Press 'a' for Android, 'i' for iOS simulator, 'w' for web,
# or scan the QR code with the Expo Go app on a physical iOS/Android device.

## Screens
| Screen | File | Description |
|--------|------|-------------|
| Login | src/screens/LoginScreen.tsx | Email/password auth with mock credentials and social placeholders. |
| ForgotPassword | src/screens/ForgotPasswordScreen.tsx | Password reset request form. |
| Home | src/screens/HomeScreen.tsx | KPI snapshot, quick actions, recent activity feed. |
| Dashboard | src/screens/DashboardScreen.tsx | Metrics, filters, charts, refresh states. |
| Features | src/screens/FeaturesScreen.tsx | Feature list with adoption progress. |
| FeatureDetail | src/screens/FeatureDetailScreen.tsx | Feature benefits, workflows, usage. |
| Resources | src/screens/ResourcesScreen.tsx | Searchable resources with bookmarks. |
| ResourceDetail | src/screens/ResourceDetailScreen.tsx | Resource details and bookmarking. |
| Profile | src/screens/ProfileScreen.tsx | Account, settings, navigation to support flows. |
| Pricing | src/screens/PricingScreen.tsx | Plan selection and billing toggle. |
| Contact | src/screens/ContactScreen.tsx | Contact form with validation and feedback. |
| Notifications | src/screens/NotificationsScreen.tsx | Notification center with read/unread management. |
| Testimonials | src/screens/TestimonialsScreen.tsx | Swipeable testimonials with pagination. |
| NotFound | src/screens/NotFoundScreen.tsx | Fallback screen for unknown routes. |

## Navigation map
- Login -> MainTabs (tap “Sign In” with demo credentials)
- Login -> ForgotPassword (tap “Forgot password?”)
- ForgotPassword -> Login (tap “Back to login”)
- Features -> FeatureDetail (tap a feature card)
- Resources -> ResourceDetail (tap a resource card)
- Profile -> Pricing (tap “Change” in Plan)
- Profile -> Contact (tap “Contact us”)
- Profile -> Notifications (tap “Notification center”)
- Profile -> Testimonials (tap “Testimonials”)
- Profile -> Login (tap “Log out”)

## Shared components
- src/components/HeaderBar.tsx — section header with optional action button.
- src/components/PrimaryButton.tsx — primary CTA button.
- src/components/StatCard.tsx — KPI metric card.
- src/components/SectionHeader.tsx — section title with optional action.
- src/components/StateMessage.tsx — empty/error/placeholder state component.
- src/components/Card.tsx — pressable card wrapper with split press handling.
- src/components/TogglePill.tsx — segmented toggle for filters/billing.

## Design tokens
primary, primaryDark, primaryLight, accent, background, surface, card, border, textPrimary, textSecondary, textDisabled, textInverse, success, warning, error, info, shadowColor
