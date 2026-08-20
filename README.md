# Sahra Login — React conversion

This is the login prototype converted to React. The design-system/styleguide page is excluded.

## Important

The original `components.css` is intentionally preserved because it contains the prototype's exact visual rules, responsive behavior, RTL rules, transitions, and keyframe animations. CVA is used for React button variants while the supplied design tokens remain the source of truth.

### Included login states
- Sign in
- Invalid credentials
- Account lockout
- OTP verification + shake
- Temporary-password first login
- Forgot password
- Reset link sent
- Password reset + strength meter
- Password updated
- Signed-in success
- EN / HI / AR / UR
- LTR / RTL
- Light / dark theme
- Language picker
- Role picker
- Loading overlay
- Toast

No package.json is included because the project's exact React/Tailwind/CVA/runtime versions must come from the lead.
