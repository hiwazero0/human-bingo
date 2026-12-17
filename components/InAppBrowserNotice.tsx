"use client";

import { useEffect, useState } from "react";
import { CloseIcon } from "@/components/Icons";

const DISMISSED_KEY = "human-bingo:in-app-notice-dismissed";

interface InAppBrowser {
  /** For example "Messenger", or null when the app can't be named. */
  appName: string | null;
  platform: "android" | "ios";
}

/**
 * Browsers built into chat and social apps often block the camera and
 * downloads, without showing any error. Their user agents are not
 * standardised, so this checks the known app markers first and then the
 * general signs of an embedded browser.
 */
function detectInAppBrowser(agent: string): InAppBrowser | null {
  const isAndroid = /Android/i.test(agent);
  const isIOS = /iPhone|iPad|iPod/i.test(agent);
  if (!isAndroid && !isIOS) return null;
  const platform = isAndroid ? "android" : "ios";

  let appName: string | null = null;
  if (/Messenger|MESSENGER|Orca-Android/.test(agent)) appName = "Messenger";
  else if (/FBAN|FBAV|FB_IAB|FBIOS/.test(agent)) appName = "Facebook";
  else if (/Instagram/.test(agent)) appName = "Instagram";
  else if (/Viber/i.test(agent)) appName = "Viber";
  if (appName) return { appName, platform };

  // Android WebViews add "wv"; iOS WebViews leave out the Safari token that
  // Safari, Chrome, Firefox and Edge on iOS all include.
  const isWebView = isAndroid
    ? /; wv\)/.test(agent)
    : /AppleWebKit/.test(agent) && !/Safari\//.test(agent);
  return isWebView ? { appName: null, platform } : null;
}

/** Opens Chrome, or the default browser if Chrome isn't installed. */
function chromeIntentUrl(): string {
  const { protocol, host, pathname, search, href } = window.location;
  const scheme = protocol.replace(":", "");
  return `intent://${host}${pathname}${search}#Intent;scheme=${scheme};package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(href)};end`;
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Many in-app browsers block the Clipboard API, so fall back to the old way.
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    field.setSelectionRange(0, text.length);
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  }
}

export function InAppBrowserNotice() {
  const [browser, setBrowser] = useState<InAppBrowser | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = window.sessionStorage.getItem(DISMISSED_KEY) === "1";
    } catch {
      // Storage blocked: show the notice anyway.
    }
    if (!dismissed) setBrowser(detectInAppBrowser(navigator.userAgent));
  }, []);

  if (!browser) return null;

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // Hidden for this visit only.
    }
    setBrowser(null);
  };

  const copyLink = async () => {
    setCopyState((await copyText(window.location.href)) ? "copied" : "failed");
  };

  const where = browser.appName ? `inside ${browser.appName}` : "inside an app";
  const isAndroid = browser.platform === "android";

  return (
    <section
      aria-labelledby="in-app-notice-title"
      className="relative mb-4 rounded-3xl border-2 border-primary bg-white p-4 pr-12 shadow-card sm:mb-6"
    >
      <button
        aria-label="Hide this message"
        className="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
        onClick={dismiss}
        type="button"
      >
        <CloseIcon />
      </button>
      <h2 className="font-extrabold text-primary" id="in-app-notice-title">
        Open this page in {isAndroid ? "Chrome" : "Safari"}
      </h2>
      <p className="mt-1 text-sm text-slate-700">
        You&apos;re viewing it {where}, which may block the camera and the
        board download.
      </p>
      {!isAndroid && (
        <p className="mt-2 text-sm text-slate-700">
          Tap the <strong>•••</strong> or share button, then choose{" "}
          <strong>Open in Safari</strong> or{" "}
          <strong>Open in external browser</strong>. Or copy the link and paste
          it into Safari.
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        {isAndroid && (
          <a className="btn-primary min-h-11 px-4 py-2 text-sm" href={chromeIntentUrl()}>
            Open in Chrome
          </a>
        )}
        <button
          className={`${isAndroid ? "btn-secondary" : "btn-primary"} min-h-11 px-4 py-2 text-sm`}
          onClick={copyLink}
          type="button"
        >
          {copyState === "copied" ? "Link copied" : "Copy link"}
        </button>
      </div>
      <p aria-live="polite" className="mt-2 text-xs text-slate-600">
        {copyState === "copied" &&
          `Now paste it into ${isAndroid ? "Chrome" : "Safari"}.`}
        {copyState === "failed" &&
          "Couldn't copy here. Use the app's ••• menu to copy or open the link instead."}
      </p>
    </section>
  );
}
