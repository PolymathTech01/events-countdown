# Event Countdown Collection

A modern, interactive countdown timer application built with Next.js, TypeScript, and a focus on delightful user experience.

## What I Built

A responsive web application that allows users to create, manage, and track multiple countdown timers for important events. The app features real-time updates, visual urgency indicators, and celebratory confetti animations when events complete.

### Core Features

- **Create & Edit Events**: Intuitive forms with validation for adding new countdowns or modifying existing ones
- **Real-time Updates**: Live countdown displays that update every second
- **Visual Urgency System**: Color-coded cards that distinguish between immediate, soon, moderate, and distant events
- **Confetti Celebrations**: Canvas-confetti animations trigger when events reach zero for a memorable UX
- **Persistent Storage**: Events are saved to localStorage and persist between sessions
- **Responsive Design**: Works seamlessly across desktop and mobile devices
- **Consistent Card Heights**: Uniform grid layout for better visual hierarchy

## Technology Choices & Reasoning

### Framework & Language

- **Next.js 16** with App Router for modern React patterns and excellent performance
- **TypeScript** for type safety and better developer experience
- **Tailwind CSS** with TailwindCSS 4 for rapid, consistent styling

### State Management & Data Handling

- **usehooks-ts** for simple, focused hooks like `useLocalStorage` and `useInterval`
- **Zod** for runtime type validation and form schema validation
- **date-fns** for reliable date calculations and formatting (chosen over moment.js for smaller bundle size)

### UI & Animation

- **Shadcn/UI** for consistent, accessible component library
- **Framer Motion** for smooth, performant animations and transitions
- **Lucide React** for crisp, consistent iconography
- **Canvas-confetti** for celebration animations (lightweight and fun)

### Architecture Decisions

- **Custom hooks pattern** (`useCountdownEvents`, `useCountdownTimer`) for separation of concerns
- **Component composition** with clear prop interfaces and reusable components
- **Type-first development** with comprehensive TypeScript interfaces and Zod schemas
- **Folder structure** organized by feature (countdown components, hooks, types, utils)

## Key Design Decisions

1. **Real-time Updates**: Used `useInterval` instead of `setTimeout` for consistent, predictable updates
2. **Urgency-based Sorting**: Events automatically sort by urgency, then by time remaining
3. **Visual Feedback**: Different color schemes and animations based on event proximity
4. **Form Validation**: Client-side validation with Zod schemas for immediate feedback
5. **Uniform Card Heights**: CSS Grid with `auto-rows-fr` ensures consistent layout
6. **Confetti Timing**: Detects transition from active to expired to trigger celebrations

## What I'd Improve With More Time

### Enhanced Features

- **Circular Progress Rings**: Using Recharts for visual time progress indicators
- **Drag & Drop Reordering**: Implement dnd-kit for custom event organization
- **Custom Event Colors**: Allow users to pick themes and colors for events
- **Sound Notifications**: Audio alerts for upcoming deadlines
- **Export/Import**: JSON export/import functionality for sharing event lists
- **Recurring Events**: Support for repeating countdowns (birthdays, anniversaries)

### Technical Improvements

- **Backend Integration**: Replace localStorage with a proper database and user accounts
- **Performance Optimization**: Virtual scrolling for large event lists
- **Offline Support**: PWA capabilities with service workers
- **Advanced Animations**: More sophisticated micro-interactions and loading states
- **Testing**: Comprehensive unit and integration test suite
- **Accessibility**: Enhanced screen reader support and keyboard navigation

### UX Enhancements

- **Timezone Support**: Handle events across different timezones
- **Better Mobile Experience**: Native-feeling mobile interactions
- **Dark/Light Mode**: User preference for theme switching
- **Event Categories**: Organize events by type (work, personal, holidays)
- **Search & Filter**: Find events quickly in large collections

## Challenges Faced

### 1. React State Management

**Challenge**: Synchronous `setState` calls in `useEffect` causing cascading render warnings.  
**Solution**: Restructured the `useCountdownTimer` hook to use `useCallback` and separate state update phases, preventing synchronous state changes that triggered React's warning system.

### 2. Consistent Card Heights

**Challenge**: Countdown cards had varying heights based on content length and time breakdowns.  
**Solution**: Implemented CSS Grid with `auto-rows-fr` and flexbox layout (`h-full`, `flex flex-col`) to ensure uniform card dimensions across all viewport sizes.

### 3. Confetti Timing Detection

**Challenge**: Accurately detecting when an event transitions from active to expired for confetti triggers.  
**Solution**: Used `useRef` to track previous status states and compare with current states, triggering confetti only on the exact moment of transition.

### 4. Dependency Conflicts

**Challenge**: Version conflicts with `@tanstack/zod-form-adapter` due to Zod v4 vs v3 peer dependencies.  
**Solution**: Built custom form validation using native React state and Zod validation calls, avoiding the problematic adapter while maintaining type safety.

### 5. Date Handling Edge Cases

**Challenge**: Ensuring accurate time calculations across different timezones and handling edge cases (negative values, DST changes).  
**Solution**: Leveraged date-fns library for reliable date arithmetic and consistently used UTC timestamps for calculations.

## Time Spent

**Total Development Time**: ~6-8 hours

- **Initial Setup & Architecture** (1.5 hours): Project structure, TypeScript configuration, essential dependencies
- **Core Features Implementation** (3 hours): Countdown logic, event management hooks, basic UI components
- **UI/UX Polish** (2 hours): Card styling, animation integration, responsive design
- **Advanced Features** (1.5 hours): Confetti celebrations, form validation, editing functionality
- **Bug Fixes & Optimization** (1 hour): React warnings, height consistency, edge case handling

## Result

A polished, production-ready countdown application that demonstrates modern React patterns, thoughtful UX design, and attention to detail. The app successfully balances functionality with delight, creating an engaging experience for users tracking their important events.

## Getting Started

First, install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can create new countdown events, edit existing ones, and watch the confetti celebration when events complete!

---

_Built using Next.js, TypeScript, and modern web technologies._
