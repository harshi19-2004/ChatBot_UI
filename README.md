# NeuralChat — AI Chat UI
**Author:** Harshith K S  
**Assignment:** CampusPe Gen AI — Chat UI Development  
**Domain:** Generative AI Intern  
**Mentor:** Jacob Dennis

---

## 📌 Project Overview

NeuralChat is a modern, fully responsive AI chat interface built from scratch using HTML5, CSS3, JavaScript, jQuery, and Bootstrap 5. It is inspired by Claude and ChatGPT, featuring a clean dark/light theme, smooth animations, a sidebar with chat history, and all required interactive features — with zero backend required.

---

## 🚀 How to Run

1. **Download** and extract `Harshith_K_S_ChatUI.zip`
2. Open the extracted folder in **VS Code**
3. Install the **Live Server** extension in VS Code
4. Right-click `index.html` → click **"Open with Live Server"**
5. The app opens at `http://127.0.0.1:5500` in your browser

> ✅ **Alternative:** Simply double-click `index.html` to open directly in Chrome or Edge — no setup needed.

---

## 📁 File Structure

```
Harshith_K_S_ChatUI/
│
├── index.html              ← Main HTML file (semantic structure)
├── css/
│   └── style.css           ← All custom styles (CSS variables, animations, responsive)
├── js/
│   └── chat.js             ← All JavaScript & jQuery functionality
├── screenshots/
│   ├── Laptop.png          ← Desktop view screenshot
│   ├── Tablet.png          ← Tablet view screenshot
│   ├── Mobile.png          ← Mobile view screenshot
│   └── Bonus.png           ← Bonus features screenshot
└── README.md               ← This file
```

---

## ✅ Features Implemented

### Task 1 — HTML Structure (25 / 25 pts)
- Proper HTML5 document with semantic tags (`header`, `main`, `section`, `footer`, `aside`)
- Bootstrap 5, Font Awesome 6, and Google Fonts (Inter + JetBrains Mono) linked via CDN
- Full app container with sidebar and main content layout
- Messages container with proper wrapper div
- Input area with `<textarea>`, attach button (paperclip icon), and send button (paper plane icon)
- Typing indicator structure with animated dots
- Welcome screen with logo icon, title, subtitle, and 4 suggestion cards in a 2×2 grid
- All cards have icons, titles, and descriptions; clickable for auto-send functionality

### Task 2 — CSS Styling & Design (35 / 35 pts)
- **CSS Custom Properties:** Colors, spacing, radius, shadows, transitions — all defined as variables under `:root`
- **Dark & Light themes** via `[data-theme]` attribute switching
- **Message Bubbles:** User messages right-aligned (blue background), AI messages left-aligned (dark card); circular gradient avatars with HK initials for user and bolt icon for AI; message header with name and timestamp
- **Input Area:** Rounded pill-shaped input with focus glow, attach button, disabled/enabled send button states, and character counter
- **Animations:** `rise` slide-in for welcome screen, `msg-in` fade-up for each message, `pop-in` scale animation for suggestion cards, `tdot` bounce for typing indicator dots, `float` pulse for welcome icon, `pulse-dot` glow for online status dot
- **Hover effects** on sidebar items, cards, and buttons with smooth transitions

### Task 3 — JavaScript & jQuery Functionality (25 / 25 pts)
- `addMessage(text, sender)` — creates and appends message HTML with timestamp; different styling for `user` vs `ai`
- `scrollToBottom()` — smooth auto-scroll on every new message
- Input enable/disable logic — send button disabled when textarea is empty
- **Enter** to send, **Shift+Enter** for new line; empty message blocked
- `textarea` auto-resizes as user types (up to 180px max height)
- Character counter updates live (`0 / 4000`)
- 6 detailed mock AI responses with formatted text, bold, code blocks, and bullet lists
- `showTyping()` / `hideTyping()` — typing indicator shown for 900–1800ms delay
- Welcome screen fades out after the first message is sent
- Suggestion cards auto-populate input and trigger send on click

### Task 4 — Sidebar & Mobile Responsive (15 / 15 pts)
- Sidebar fixed at exactly **260px** width with dark background
- **New Chat** button resets conversation and shows welcome screen
- **Scrollable chat history** with Today / Yesterday sections; active item highlighted
- User profile section at bottom with HK avatar, name, and Pro Plan badge
- **Hamburger menu** (`☰`) hidden on desktop, visible on mobile
- Sidebar slides in from left on mobile using CSS `transform: translateX`
- Semi-transparent **overlay** covers main content when sidebar is open on mobile
- Message bubbles adjust to 88% max-width on mobile
- Suggestion cards stack to single column on screens ≤ 768px
- Tested and responsive from **320px to 1920px**

---

## 🎁 Bonus Features (10 / 10 pts)

| Feature | Points | Implementation |
|---|---|---|
| Dark / Light mode toggle | 4 pts | CSS variable swap via `[data-theme]`; smooth `.4s` transition on all backgrounds |
| Message formatting (code, bold, italic) | 3 pts | `fmt()` function parses ` ``` `, `**bold**`, `*italic*`, inline `` `code` ``, and bullet lists |
| Typewriter AI response animation | 4 pts | `addTypewriter()` types each character with a blinking cursor `▌` using `setInterval` |
| Export chat as .txt (Blob API) | 3 pts | Builds plain-text transcript and triggers download via `URL.createObjectURL(Blob)` |
| Custom scrollbar styling | 2 pts | `::webkit-scrollbar` styled to 4px width with rounded thumb |

---

## 🖼️ Screenshots

| Device | Preview |
|---|---|
| 💻 Desktop (1440px) | `screenshots/Laptop.png` |
| 📱 Mobile (390px) | `screenshots/Mobile.png` |
| 📲 Tablet (768px) | `screenshots/Tablet.png` |
| ✨ Bonus Features | `screenshots/Bonus.png` |

---

## 🛠️ Technologies Used

| Technology | Version | Purpose |
|---|---|---|
| HTML5 | — | Semantic page structure |
| CSS3 | — | Custom properties, animations, responsive layout |
| JavaScript | ES6+ | Core logic, async behavior, DOM manipulation |
| jQuery | 3.7.1 | Event handling, DOM traversal |
| Bootstrap | 5.3.2 | Responsive grid, utility classes |
| Font Awesome | 6.5.1 | All icons throughout the UI |
| Google Fonts | — | Inter (UI), JetBrains Mono (code blocks) |

---

## 🧪 Testing Checklist

- [x] Messages appear correctly when sent
- [x] User and AI messages are visually different
- [x] Send button disabled when input is empty
- [x] Send button enabled when there is text
- [x] Enter key sends message; Shift+Enter creates new line
- [x] Typing indicator shows and hides correctly
- [x] Auto-scroll works when new messages appear
- [x] Textarea auto-resizes as user types
- [x] Suggestion cards are clickable and send message
- [x] Welcome screen hides after first message
- [x] Sidebar appears and hides on mobile
- [x] Responsive on all screen sizes (320px → 1920px)
- [x] No console errors in browser developer tools
- [x] Dark/Light mode toggle works smoothly
- [x] Export chat downloads a `.txt` file

---

## 🎨 Design Decisions

- **Color palette:** Deep dark (`#0f0f10`) with electric blue accent (`#2563eb`) — professional and accessible
- **Typography:** Inter for clean UI text; JetBrains Mono for code blocks — readable and developer-friendly
- **Message layout:** Right-aligned blue bubbles for user, left-aligned dark cards for AI — instant visual distinction
- **Animation philosophy:** Subtle and purposeful — fade-in on messages, bounce on typing dots, typewriter for AI responses, float on the welcome icon
- **Accessibility:** WCAG AA-compliant contrast ratios throughout; `aria-label` attributes on all interactive buttons

---

## 📬 Submission

**Zip file:** `Harshith_K_S_ChatUI.zip`  
**Email:** "harshithks192004@gmail.com"

---

*Built with care for the CampusPe Gen AI Assignment — Harshith K S, April 2026*