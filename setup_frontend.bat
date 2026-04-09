@echo off
cd frontend
call npm install
call npm install tailwindcss postcss autoprefixer framer-motion react-hook-form zod @hookform/resolvers axios recharts react-router-dom lucide-react clsx tailwind-merge
call npx tailwindcss init -p
