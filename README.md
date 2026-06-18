# Manas Ranjan Tripathy — Portfolio

Personal portfolio website built with Next.js, showcasing my work, skills, and experience as a MERN Stack Developer.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion v12
- **Icons:** Lucide React
- **Email:** Nodemailer
- **Runtime:** Node.js

## Features

- Responsive design across all devices
- Animated sections (Hero, About, Skills, Experience, Education, Projects)
- Contact form with email delivery via Nodemailer
- Server-side API route for handling form submissions

## Project Structure

```
├── app/
│   ├── api/contact/     # Contact form API route
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Education.tsx
│   ├── Projects.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
└── public/
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Create a `.env.local` file in the root directory:

```env
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password_or_app_password
```

## License

ISC © [Manas Ranjan Tripathy](https://github.com/manas-ranjan-tripathy)
