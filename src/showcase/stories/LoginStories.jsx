'use client';

import { Button, Card, Input, Link, PasswordInput } from '@/components/ui';
import { MailOutlineIcon } from '@/components/icons';
import { Story } from '../kit';
import styles from './login.module.scss';

/**
 * The One Account sign-in page, rebuilt from library components to match
 * UAT. Figma: ❖ Login / Login (UAT). A layout reference, not a working form.
 */
export function LoginPanel() {
  return (
    <Card variant="panel" as="form" className={styles.panel} onSubmit={(e) => e.preventDefault()}>
      <div className={styles.fields}>
        <Input
          label="Username:"
          placeholder="Enter your username here"
          autoComplete="username"
          iconLeft={<MailOutlineIcon />}
          footer={
            <Link variant="subtle" href="#">
              I&apos;ve forgotten my username
            </Link>
          }
        />
        <PasswordInput
          placeholder="Enter your password here"
          footer={
            <Link variant="subtle" href="#">
              I&apos;ve forgotten my password
            </Link>
          }
        />
      </div>
      <Button type="submit" size="lg" fullWidth>
        Sign in
      </Button>
      <p className={styles.note}>
        Don&apos;t have an online account yet?
        <br />
        <Link href="#">Register now</Link>
      </p>
    </Card>
  );
}

export default function LoginStories() {
  return (
    <Story
      title="Sign in"
      description="Logo, the Sign In / Register pill switch, the login panel, a one-time payment button and the business link, all on the brand purple."
      surface="brand"
      padding="none"
    >
      <div className={styles.screen}>
        <img className={styles.logo} src="/energia-logo-white.svg" alt="Energia" width={120} height={40} />
        <nav className={styles.switch} aria-label="Account">
          <Button variant="inverse" shape="pill" size="lg" as="a" href="#" aria-current="page">
            Sign In
          </Button>
          <Button variant="inverse-outline" shape="pill" size="lg" as="a" href="#">
            Register
          </Button>
        </nav>
        <p className={styles.intro}>
          Pay bills and manage your
          <br />
          account online.
        </p>
        <LoginPanel />
        <Button variant="inverse-outline" as="a" href="#">
          Make a one-time payment
        </Button>
        <Link variant="inverse" href="#">
          Energia business customer? Login here
        </Link>
      </div>
    </Story>
  );
}
