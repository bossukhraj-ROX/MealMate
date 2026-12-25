import AppLink from './AppLink'
import MealMateLogo from './MealMateLogo'
import { InstagramIcon, TikTokIcon } from './Icons'
import {
  INSTAGRAM_URL,
  LEVEL_REPLY_URL,
  MONEY_RESET_URL,
  ROX_URL,
  TIKTOK_URL,
} from '../data/showcase'

export default function Footer() {
  return (
    <footer className="mm-footer rx-footer">
      <div className="mm-footer-panel rx-footer-panel">
        <div className="rx-footer-top">
          <div className="rx-footer-brand">
            <AppLink href="/" className="mm-footer-brand" aria-label="MealMate home">
              <MealMateLogo className="mm-footer-logo" />
              <span className="mm-footer-name">MealMate</span>
            </AppLink>
            <div className="mm-footer-signature">
              <p className="mm-footer-kicker">An international cookbook</p>
              <p className="mm-footer-tagline">Discover the world through food.</p>
            </div>
            <nav className="mm-footer-socials" aria-label="MealMate social media">
              <a
                className="mm-social mm-social-instagram"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Follow MealMate on Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                className="mm-social mm-social-tiktok"
                href={TIKTOK_URL}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Follow MealMate on TikTok"
              >
                <TikTokIcon />
              </a>
            </nav>
            <a className="mm-footer-email" href="mailto:rroyalhq@gmail.com">
              rroyalhq@gmail.com
            </a>
          </div>

          <nav className="rx-footer-cols" aria-label="Footer">
            <div className="rx-footer-col">
              <p className="rx-footer-col-title">Cookbook</p>
              <ul className="mm-footer-links">
                <li><AppLink href="/#cuisines">Cuisines</AppLink></li>
                <li><AppLink href="/#inside">Inside</AppLink></li>
                <li><AppLink href="/#how-it-works">How it works</AppLink></li>
                <li><AppLink href="/#faq">FAQ</AppLink></li>
              </ul>
            </div>
            <div className="rx-footer-col">
              <p className="rx-footer-col-title">Support</p>
              <ul className="mm-footer-links">
                <li><AppLink href="/support">Support</AppLink></li>
                <li><a href="mailto:rroyalhq@gmail.com">Email us</a></li>
                <li><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer noopener">@mealmateplan</a></li>
              </ul>
            </div>
            <div className="rx-footer-col">
              <p className="rx-footer-col-title">Legal</p>
              <ul className="mm-footer-links">
                <li><AppLink href="/privacy">Privacy</AppLink></li>
                <li><AppLink href="/terms">Terms</AppLink></li>
                <li><AppLink href="/refund">Refund</AppLink></li>
              </ul>
            </div>
          </nav>
        </div>

        <section className="founder-strip rx-founder" aria-labelledby="founder-strip-title">
          <p className="founder-strip-title" id="founder-strip-title">More from the same founder</p>
          <div className="founder-pills">
            <a className="founder-pill" href={ROX_URL} target="_blank" rel="noopener" aria-label="Visit ROX wallpapers">
              <img src="/images/brand-rox.png" alt="" width="28" height="28" />
              <span>ROX</span>
            </a>
            <a className="founder-pill" href={MONEY_RESET_URL} target="_blank" rel="noopener" aria-label="Visit Money Reset">
              <img src="/images/brand-mr.svg?v=concept-c" alt="" width="28" height="28" />
              <span>Money Reset</span>
            </a>
            <a className="founder-pill" href={LEVEL_REPLY_URL} target="_blank" rel="noopener noreferrer" aria-label="Visit LevelReply">
              <img src="/images/brand-lr.svg?v=glossy" alt="" width="28" height="28" />
              <span>LevelReply</span>
            </a>
          </div>
        </section>

        <div className="rx-footer-bottom">
          <p className="mm-footer-copy">© 2026 MealMate All Rights Reserved</p>
          <a className="rx-back-top" href="#top" aria-label="Back to top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
