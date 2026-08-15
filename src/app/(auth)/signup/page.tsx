// src/app/(auth)/signup/page.tsx
import { Suspense } from 'react'
import SignupForm from './SingupForm'

export default function SignupPage() {
  return (
    <Suspense fallback={null}>
      <SignupForm />
    </Suspense>
  )
}