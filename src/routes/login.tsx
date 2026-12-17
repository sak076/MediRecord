import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, Eye, EyeOff, Info, Loader2, PlayCircle } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LanguageToggle } from '@/components/site/LanguageToggle'
import { Logo } from '@/components/site/Logo'
import { useDemo } from '@/lib/demo-store'
import { useI18n } from '@/lib/i18n'

export const Route = createFileRoute('/login')({
  head: () => ({ meta: [{ title: 'Login · MediRecord' }] }),
  component: LoginPage,
})

const IDENT_RE = /^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+?\d[\d\s-]{8,14}\d)$/

function LoginPage() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const { startDemo, login, signup } = useDemo()
  const [tab, setTab] = useState('login')

  const goDemo = () => {
    startDemo()
    toast.success('Demo session started', { description: 'You are exploring MediRecord with sample data.' })
    void navigate({ to: '/app' })
  }

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden overflow-hidden bg-deep p-12 text-white lg:flex lg:flex-col">
        <div className="mr-grid-bg absolute inset-0 opacity-25 invert" aria-hidden />
        <Link to="/" className="relative">
          <Logo light />
        </Link>
        <div className="relative mt-auto max-w-md">
          <h2 className="text-4xl leading-tight font-semibold">Your Health Records. Your Family. One Place.</h2>
          <p className="mt-5 text-white/70">
            Records, prescriptions, medicine schedules, family profiles and an emergency card — organised in one simple
            dashboard.
          </p>
          <ul className="mt-10 grid gap-3 text-sm text-white/80">
            {['No sign-up needed for the demo', 'English and Hindi interface', 'Demo data saved only in this browser'].map((x) => (
              <li key={x} className="flex items-center gap-2.5">
                <span className="size-1.5 rounded-full bg-[#7fd1ab]" /> {x}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <main className="flex flex-col px-4 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-deep">
            <ArrowLeft className="size-4" /> {t('common.backToSite')}
          </Link>
          <LanguageToggle />
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-10">
          <Link to="/" className="lg:hidden">
            <Logo />
          </Link>
          <h1 className="mt-6 text-3xl font-semibold text-deep lg:mt-0">{t('auth.welcome')}</h1>

          <div className="mt-5 flex gap-3 rounded-xl border border-brand/25 bg-mint px-4 py-3 text-sm text-deep">
            <Info className="mt-0.5 size-4 shrink-0 text-brand" />
            <p>{t('auth.demoNotice')}</p>
          </div>

          <Button size="lg" className="mt-6 h-12 w-full rounded-xl" onClick={goDemo}>
            <PlayCircle /> {t('auth.demoBtn')}
          </Button>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> or use a local demo account <span className="h-px flex-1 bg-border" />
          </div>

          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">{t('auth.login')}</TabsTrigger>
              <TabsTrigger value="signup">{t('auth.signup')}</TabsTrigger>
            </TabsList>
            <TabsContent value="login" className="mt-5">
              <AuthForm
                mode="login"
                onSubmit={async (v) => {
                  const r = await login(v.identifier, v.password)
                  if (r.ok) {
                    toast.success('Logged in', { description: 'Welcome back to MediRecord.' })
                    void navigate({ to: '/app' })
                  }
                  return r
                }}
              />
            </TabsContent>
            <TabsContent value="signup" className="mt-5">
              <AuthForm
                mode="signup"
                onSubmit={async (v) => {
                  const r = await signup(v.name, v.identifier, v.password)
                  if (r.ok) {
                    toast.success('Demo account created', { description: 'Your account is stored in this browser only.' })
                    void navigate({ to: '/app' })
                  }
                  return r
                }}
              />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}

type Values = { name: string; identifier: string; password: string }

function AuthForm({ mode, onSubmit }: { mode: 'login' | 'signup'; onSubmit: (v: Values) => Promise<{ ok: boolean; error?: string }> }) {
  const { t } = useI18n()
  const [values, setValues] = useState<Values>({ name: '', identifier: '', password: '' })
  const [errors, setErrors] = useState<Partial<Record<keyof Values | 'form', string>>>({})
  const [show, setShow] = useState(false)
  const [pending, setPending] = useState(false)

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined, form: undefined }))
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    const er: typeof errors = {}
    if (mode === 'signup' && values.name.trim().length < 2) er.name = 'Please enter your name.'
    if (!IDENT_RE.test(values.identifier.trim())) er.identifier = 'Enter a valid email address or a 10–15 digit mobile number.'
    if (values.password.length < 6) er.password = 'Password must be at least 6 characters.'
    setErrors(er)
    if (Object.keys(er).length) return
    setPending(true)
    const r = await onSubmit(values)
    setPending(false)
    if (!r.ok) setErrors({ form: r.error })
  }

  const id = (k: string) => `${mode}-${k}`
  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      {mode === 'signup' && (
        <div className="grid gap-2">
          <Label htmlFor={id('name')}>{t('auth.name')}</Label>
          <Input id={id('name')} value={values.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} />
          {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
        </div>
      )}
      <div className="grid gap-2">
        <Label htmlFor={id('identifier')}>{t('auth.identifier')}</Label>
        <Input
          id={id('identifier')}
          value={values.identifier}
          onChange={set('identifier')}
          autoComplete="username"
          placeholder="name@example.com or 98XXXXXXXX"
          aria-invalid={!!errors.identifier}
        />
        {errors.identifier && <p className="text-xs text-destructive">{errors.identifier}</p>}
      </div>
      <div className="grid gap-2">
        <Label htmlFor={id('password')}>{t('auth.password')}</Label>
        <div className="relative">
          <Input
            id={id('password')}
            type={show ? 'text' : 'password'}
            value={values.password}
            onChange={set('password')}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            aria-invalid={!!errors.password}
            className="pr-10"
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-deep"
            aria-label={show ? 'Hide password' : 'Show password'}
          >
            {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
        {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
      </div>
      {errors.form && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2.5 text-sm text-destructive">
          {errors.form}
        </p>
      )}
      <Button type="submit" variant="outline" size="lg" className="mt-1 h-11 rounded-xl" disabled={pending}>
        {pending ? <Loader2 className="animate-spin" /> : null}
        {mode === 'login' ? t('auth.loginBtn') : t('auth.signupBtn')} {!pending && <ArrowRight />}
      </Button>
      {mode === 'login' && (
        <p className="text-center text-xs text-muted-foreground">OTP login and password recovery are planned for the backend phase.</p>
      )}
    </form>
  )
}
