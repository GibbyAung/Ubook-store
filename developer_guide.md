# UBook Store - Developer Guide

## Overview
A high-performance, responsive bookstore application built with React and Tailwind CSS. Features print, e-book, and audiobook sales with integrated Myanmar payment gateways (KBZPay, AYA Pay) and Gemini AI recommendations.

## Tech Stack
- **Frontend**: React (ESM via esm.sh), Tailwind CSS.
- **Icons**: Lucide React.
- **AI Integration**: Google Gemini API (@google/genai).
- **Design System**: Glassmorphism with dark/light mode persistence and high-end typography.

## Project Structure
- `App.tsx`: Main entry point and view routing logic.
- `Navbar.tsx`: Responsive navigation with integrated search and "Celestial" theme toggle.
- `Checkout.tsx`: Standardized multi-step checkout for physical products and digital goods.
- `ELibrary.tsx`: Subscription-based partner library access and digital content shelf.
- `AILibrarian.tsx`: AI-powered chat interface for book discovery and general literature queries.
- `constants.ts`: Catalog data and dummy content generation logic.
- `services/geminiService.ts`: Core AI integration logic using Google's GenAI SDK.

## Functional Features
### 1. Unified Checkout Experience
All purchases (books and subscriptions) use a consistent 3-step flow:
- **Details**: Plan selection or Shipping address input.
- **Payment**: Myanmar Wallet selection (KBZPay/AYAPay) with QR support.
- **Verification**: Simulated secure gateway processing.

### 2. Multi-Format Support
Handles three distinct product types:
- `Print`: Requires shipping address.
- `E-Book`: Unlocks immediate access in the "My Shelf" section.
- `Audiobook`: Digital access with dedicated media status tracking.

### 3. Responsive Design
- **Mobile**: Grid columns adjust (2 cols on mobile, up to 5 on desktop). Touch targets are optimized for fingers.
- **iOS/Android**: Uses backdrop filters for a native application feel.

## AI Integration
The app uses **Gemini 3 Flash** for speed and cost-effectiveness in text tasks and **Gemini 2.5 Flash Image** for visual tasks.
- **Search Grounding**: Future-ready for web-grounded results.
- **Personalization**: Analyzes user library history to provide tailored reading picks.

## Payment Configuration
The payment system is currently a high-fidelity simulation designed for easy integration with actual KBZPay or AYA Pay merchant APIs. Phone number formatting and QR visualization are already implemented.

---
*Created for UBook Store 2024*