Patient profiles • Medicine reminders • Appointment scheduling • Adherence tracking • Family health hub • Medical ID • Prescription scanning • Medicine interaction checker • Health vitals • Gamification

🎨 DESIGN SYSTEM
Colors
Background: #0A0E27 (deep navy)
Cards: #141B3A with glassmorphism (rgba(30, 39, 73, 0.6) + blur 24px)
Primary Purple: #7C3AED
Secondary Pink: #EC4899
Success: #10B981 | Warning: #F59E0B | Error: #EF4444
Text: #F8FAFC (primary), #94A3B8 (secondary), #64748B (tertiary)
Gradients: Purple→Pink (135deg), Purple→Lavender for buttons
Typography
Headings: Poppins Bold/SemiBold (40px→16px scale)
Body: Inter Regular (18px→14px)
Buttons: Poppins SemiBold 16px
Spacing (4px base)
4, 8, 12, 16, 20, 24, 32, 48, 64px

Borders
8px (chips), 12px (inputs), 16px (buttons), 24px (cards), 999px (pills)

Shadows
Purple glow: 0 8px 32px rgba(124, 58, 237, 0.15) with 6 elevation levels

📱 15 KEY SCREENS TO DESIGN
Splash - 3D pill icon, gradient bg, loading bar
Welcome - 3-slide carousel with illustrations
Profile Setup - Single card form: name, age, blood group (8 pills), emergency contact
Permissions - 3 cards (notifications, calendar, camera) with toggles
Home Dashboard - Status card (circular progress 88%, streak 🔥12), Next medicine card, Week chart, Quick actions grid
Medicines List - Adherence bar, today's schedule (expandable cards: taken=green glow, pending=purple pulse, upcoming=gray), swipeable all medicines
Add Medicine - Scan prescription card, manual form (name, type icons, dosage, schedule with time pickers, duration radios, instructions chips, stock)
Medicine Details - Adherence ring, trend chart, schedule, stock status, intake history
Calendar - Custom month view with colored dots (purple=med, pink=appt, green=done), selected date events
Add Appointment - Doctor dropdown, date/time pickers, location, reason, notes, documents checklist, reminders toggles
Profile - Hero card with photo, 3 stat cards (adherence/streak/doses), health sections (meds/conditions/allergies/doctors), emergency contact, medical ID
Settings - Grouped sections: appearance (theme/color/size), notifications (toggles), privacy (locks), integrations, data export
Full-Screen Notification - Centered 3D pill, time, medicine info card, swipe-up gesture, snooze/skip buttons
Family Hub - Profile switcher carousel, today's overview cards per member, upcoming appointments, SOS
Health Vitals - BP/sugar/weight/steps cards with charts, color-coded status
🧩 COMPONENT LIBRARY
Buttons
Primary: Gradient bg, white text, 16px radius, purple shadow
Secondary: Transparent, 2px purple border gradient, lavender text
FAB: 56×56px circle, gradient, bottom-right, breathing glow
Cards
Glassmorphic: rgba(30,39,73,0.6), blur 24px, 1px purple border 0.3 opacity, 24px radius, 24px padding
States: Success=green glow, Warning=amber, Error=red
Inputs
Text: Dark bg, purple border, 12px radius, focus=glow+label slide up
Chips: Unselected=border only, Selected=gradient fill, 999px radius
Navigation
Bottom Tab: 88px height, glassmorphic, 5 tabs, active=gradient text+underline pill
Top Bar: 64px, blurred bg, title H3, hamburger left, actions right
Progress
Linear: 8px height, gradient fill purple→pink
Circular: 8px stroke, gradient, glow, sizes: 80/120/160px
🎬 ANIMATIONS
Button press: Scale 1→0.95→1 (150ms)
Card hover: Lift -4px, shadow increase (200ms)
Modal entry: Slide up + fade (400ms ease-out)
Toggle: Thumb slides with spring (250ms)
Confetti: On save success
Breathing glow: FAB pulse (3s loop)
✨ SPECIAL EFFECTS
Glassmorphism:

text

background: rgba(30, 39, 73, 0.6);
backdrop-filter: blur(24px);
border: 1px solid rgba(124, 58, 237, 0.3);
box-shadow: 0 8px 32px rgba(124, 58, 237, 0.15);
Glow:

text

box-shadow: 0 0 24px rgba(124, 58, 237, 0.5);
📋 DESIGN CHECKLIST
✅ All screens 393×852px
✅ 4px spacing grid
✅ Purple/pink gradient throughout
✅ Glassmorphic cards with glow borders
✅ Poppins + Inter fonts
✅ All states (default/hover/active/disabled/loading/empty/error)
✅ Swipe gestures shown (right=mark taken, left=edit/delete)
✅ 44×44px min touch targets
✅ Dark mode optimized
✅ Empty states with friendly illustrations
✅ Success animations (confetti, checkmarks)

🎯 STYLE KEYWORDS
Neo-brutalism + Glassmorphism + Premium dark luxury + Medical professionalism + Warm approachable + Bold confident + Delightful micro-interactions + Trust-building clarity

DELIVERABLES: 15 high-fidelity screens, component library, design system page, interactive prototype, all states, flow annotations, developer handoff specs

Design a production-ready premium health app that makes users WANT to take their medicines just to interact with it. 🚀