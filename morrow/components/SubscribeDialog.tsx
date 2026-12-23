"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CloseIcon, CheckIcon } from "./Icons";
import styles from "./SubscribeDialog.module.css";

/**
 * Mailing-list dialog built on the native <dialog> element (focus trap and
 * Esc handling come from the platform). The form is a client-side demo: on
 * submit it swaps to a "Thank you" state and nothing leaves the browser.
 */
export function SubscribeDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Reset the success state shortly after the dialog closes.
  useEffect(() => {
    if (open) return;
    const timer = window.setTimeout(() => setDone(false), 400);
    return () => window.clearTimeout(timer);
  }, [open]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setDone(true);
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="subscribe-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      {open && (
        <div className={styles.panel}>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close subscribe dialog">
            <CloseIcon size={20} />
          </button>

          {done ? (
            <div className={styles.thanks} role="status">
              <span className={styles.thanksIcon} aria-hidden="true">
                <CheckIcon size={26} />
              </span>
              <h2 id="subscribe-title" className={`tMd ${styles.title}`}>
                Thank you
              </h2>
              <p className="body">You are on the list. We will write when there is something worth reading.</p>
              <p className={styles.note}>
                Concept-site demo: no details were sent or stored anywhere.
              </p>
              <button type="button" className="btn" onClick={onClose}>
                Close
              </button>
            </div>
          ) : (
            <>
              <h2 id="subscribe-title" className={`tMd ${styles.title}`}>
                Join our mailing list
              </h2>
              <p className={styles.intro}>
                A short letter every few months: new work, research notes from The Ground Floor, and the occasional open
                studio invitation.
              </p>
              <form className={styles.form} onSubmit={onSubmit}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="sub-first">First name</label>
                    <input id="sub-first" name="firstName" type="text" autoComplete="given-name" required />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="sub-last">Last name</label>
                    <input id="sub-last" name="lastName" type="text" autoComplete="family-name" required />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="sub-email">Email</label>
                  <input id="sub-email" name="email" type="email" autoComplete="email" inputMode="email" required />
                </div>
                <div className={styles.field}>
                  <label htmlFor="sub-org">
                    Organisation <span className={styles.optional}>(optional)</span>
                  </label>
                  <input id="sub-org" name="organisation" type="text" autoComplete="organization" />
                </div>
                <button type="submit" className={`btn ${styles.submit}`}>
                  Subscribe
                </button>
                <p className={styles.note}>Demo form: nothing leaves your browser.</p>
              </form>
            </>
          )}
        </div>
      )}
    </dialog>
  );
}
