"use client";

import { useState } from "react";
import {
  FiCamera,
  FiDownload,
  FiRefreshCw,
  FiExternalLink,
  FiInstagram,
  FiFacebook,
  FiLinkedin,
  FiCheck,
  FiArrowRight,
  FiArrowLeft,
  FiCopy,
} from "react-icons/fi";

const SITE_URL = "https://www.gastronomicartsbarcelona.com/";

const REFERRAL_LINK =
  "https://www.gastronomicartsbarcelona.com/paellaclass";

const REFERRAL_CODE = "ARRZ10";

const SUGGESTED_CAPTION = `🥘 I made authentic Spanish paella in Barcelona, shared delicious food and made wonderful memories! 🇪🇸 Definitely one of my Barcelona highlights!

📍 Gastronomic Arts Barcelona — www.gastronomicartsbarcelona.com

#MyBarcelonaPaella #GastronomicArtsBarcelona #BarcelonaFood #VisitBarcelona #PaellaExperience`;

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/gablabbcn/",
  facebook: "https://www.facebook.com/gablabbcn/",
  linkedin: "https://www.linkedin.com/company/gablabbcn/",
};

export default function GuestPhotosPage() {
  const [accessCode, setAccessCode] = useState("");
  const [classData, setClassData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const [referralCopied, setReferralCopied] = useState("");
  const [captionStatus, setCaptionStatus] = useState("");

  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.assign("/");
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();

    setError("");

    if (!/^\d{6}$/.test(accessCode)) {
      setError("Please enter a valid 6-digit access code.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/guest/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          accessCode,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to find your class. Please check your code.",
        );
      }

      setClassData(result.class);
    } catch (error) {
      console.error("Verification error:", error);

      setError(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleTryAnother = () => {
    setClassData(null);
    setAccessCode("");
    setError("");
    setReferralCopied("");
    setCaptionStatus("");
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(REFERRAL_LINK);

      setReferralCopied("link");

      setTimeout(() => {
        setReferralCopied("");
      }, 2000);
    } catch (error) {
      console.error("Copy link error:", error);
    }
  };

  const handleCopyCaption = async () => {
    setCaptionStatus("");

    try {
      await navigator.clipboard.writeText(SUGGESTED_CAPTION);
      setCaptionStatus("copied");
    } catch {
      // Fallback for browsers where the Clipboard API is unavailable.
      const textarea = document.createElement("textarea");
      textarea.value = SUGGESTED_CAPTION;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      textarea.style.top = "0";
      document.body.appendChild(textarea);

      const previousFocus = document.activeElement;
      try {
        textarea.select();
        textarea.setSelectionRange(0, textarea.value.length);

        if (!document.execCommand("copy")) {
          throw new Error("Copy unavailable");
        }

        setCaptionStatus("copied");
      } catch {
        setCaptionStatus("error");
      } finally {
        textarea.remove();
        previousFocus?.focus?.();
      }
    }
  };

  const formatDate = (date) => {
    if (!date) return "—";

    try {
      return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
    } catch {
      return date;
    }
  };

  const formatTime = (time) => {
    if (!time) return "—";

    try {
      const [hours, minutes] = time.split(":");
      const date = new Date();

      date.setHours(Number(hours), Number(minutes), 0, 0);

      return date.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return time;
    }
  };

  const photoUrl = classData?.photo_path
    ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/class-photos/${classData.photo_path}`
    : null;

  const handleDownload = async () => {
    if (!photoUrl) return;

    try {
      setDownloading(true);

      const response = await fetch(photoUrl);

      if (!response.ok) {
        throw new Error("Unable to download the photo.");
      }

      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = blobUrl;
      link.download = `gab-lab-${classData?.class_name || "class-photo"}.jpg`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download error:", error);

      window.open(photoUrl, "_blank", "noopener,noreferrer");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f6f2] px-3 py-4 sm:px-6 sm:py-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="overflow-hidden rounded-2xl border sm:rounded-3xl border-[#e7e3da] bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          {/* =========================
              HEADER
          ========================= */}
          <header className="border-b border-[#eeeae2] px-5 py-5 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Brand */}
              <a
                href={SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 items-center gap-3"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-16 sm:w-16">
                  <img
                    src="/logo.png"
                    alt="Gastronomic Arts Barcelona"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div>
                  <p className="text-lg font-bold tracking-tight text-[#182433]">
                    GAB LAB
                  </p>

                  <p className="text-xs font-medium text-[#7a8088]">
                    Gastronomic Arts Barcelona
                  </p>
                </div>
              </a>

              {/* Back navigation and social icons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleBack}
                  aria-label="Go back to the previous page"
                  className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#dfe4ea] bg-white px-3 py-2 text-sm font-semibold text-[#415a77] transition hover:bg-[#f7f8fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#415a77]"
                >
                  <FiArrowLeft size={17} />
                  Back To Photos
                </button>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e5eaf0] text-[#415a77] transition hover:bg-[#f5f6f8]"
                >
                  <FiInstagram size={17} />
                </a>

                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e5eaf0] text-[#415a77] transition hover:bg-[#f5f6f8]"
                >
                  <FiFacebook size={17} />
                </a>

                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e5eaf0] text-[#415a77] transition hover:bg-[#f5f6f8]"
                >
                  <FiLinkedin size={17} />
                </a>
              </div>
            </div>
          </header>

          {/* =========================
              ACCESS CODE VIEW
          ========================= */}
          {!classData ? (
            <div className="grid md:grid-cols-2">
              {/* Left */}
              <section className="flex flex-col justify-center border-b border-[#eeeae2] p-6 sm:p-8 md:border-b-0 md:border-r lg:p-10">
                <div className="max-w-md">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f1f3f5] text-[#415a77]">
                    <FiCamera size={22} />
                  </div>

                  <p className="mb-2 text-sm font-semibold uppercase tracking-[0.12em] text-[#8a9098]">
                    Guest Photo Access
                  </p>

                  <h1 className="text-3xl font-bold tracking-tight text-[#182433] sm:text-4xl">
                    Find your class photo
                  </h1>

                  <p className="mt-3 text-sm leading-6 text-[#667085] sm:text-base">
                    Enter the unique 6-digit access code provided after your
                    cooking experience to view and download your class photo.
                  </p>
                </div>
              </section>

              {/* Right */}
              <section className="p-6 sm:p-8 lg:p-10">
                <form onSubmit={handleVerify} className="mx-auto max-w-md">
                  <label
                    htmlFor="accessCode"
                    className="mb-2 block text-sm font-semibold text-[#182433]"
                  >
                    Access Code
                  </label>

                  <input
                    id="accessCode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={accessCode}
                    onChange={(e) => {
                      const value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 6);

                      setAccessCode(value);
                      setError("");
                    }}
                    placeholder="Enter 6-digit code"
                    className="h-12 w-full rounded-xl border border-[#dfe4ea] bg-white px-4 text-center text-lg font-semibold tracking-[0.25em] text-[#182433] outline-none transition placeholder:text-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-[#a0a6ad] focus:border-[#415a77] focus:ring-4 focus:ring-[#415a77]/10"
                  />

                  {error && (
                    <div className="mt-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading || accessCode.length !== 6}
                    className="mt-4 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#182433] px-5 text-sm font-semibold text-white transition hover:bg-[#243447] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Checking...
                      </>
                    ) : (
                      <>
                        View My Photo
                        <FiArrowRight size={17} />
                      </>
                    )}
                  </button>

                  <p className="mt-4 text-center text-xs leading-5 text-[#8a9098]">
                    Your access code is unique to your cooking class.
                  </p>
                </form>
              </section>
            </div>
          ) : (
            <div>
              {/* =========================
                  PHOTO RESULT
              ========================= */}
              <section className="border-b border-[#eeeae2] px-4 py-5 sm:px-8 sm:py-6 lg:px-10">
                {/* Compact class summary */}
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0">
                    <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
                      <FiCheck size={14} />
                      Access verified
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8a9098]">
                      Your Cooking Class
                    </p>
                    <h1 className="mt-1 break-words text-2xl font-bold tracking-tight text-[#182433] [overflow-wrap:anywhere] sm:text-3xl">
                      {classData.class_name || "Cooking Class"}
                    </h1>
                  </div>

                  <button
                    type="button"
                    onClick={handleTryAnother}
                    className="flex min-h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#dfe4ea] bg-white px-4 py-2.5 text-sm font-semibold text-[#415a77] transition hover:bg-[#f7f8fa] sm:w-fit"
                  >
                    <FiRefreshCw size={16} />
                    Try Another Code
                  </button>
                </div>

                {/* Date, time and access code: compact responsive detail strip */}
                <dl className="mt-4 grid grid-cols-2 gap-2 rounded-2xl border border-[#e8ebef] bg-[#fafbfc] p-3 sm:grid-cols-3 sm:gap-4 sm:p-4">
                  <div className="col-span-2 min-w-0 border-b border-[#e8ebef] pb-2 sm:col-span-1 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
                    <dt className="text-xs font-medium uppercase tracking-wide text-[#8a9098]">
                      Date
                    </dt>
                    <dd className="mt-1 break-words text-sm font-semibold text-[#182433]">
                      {formatDate(classData.class_date)}
                    </dd>
                  </div>
                  <div className="min-w-0 border-r border-[#e8ebef] pr-2 sm:pr-4">
                    <dt className="text-xs font-medium uppercase tracking-wide text-[#8a9098]">
                      Time
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#182433]">
                      {formatTime(classData.class_time)}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-medium uppercase tracking-wide text-[#8a9098]">
                      Access Code
                    </dt>
                    <dd className="mt-1 break-words font-mono text-sm font-semibold tracking-widest text-[#415a77]">
                      {classData.access_code || accessCode}
                    </dd>
                  </div>
                </dl>
              </section>

              {/* Photo and sharing: independent, naturally sized columns */}
              <div
                className={`grid items-start gap-5 px-4 py-5 sm:gap-6 sm:p-8 lg:gap-8 lg:p-10 ${
                  photoUrl ? "lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]" : ""
                }`}
              >
                <section className={`min-w-0 ${!photoUrl ? "mx-auto w-full max-w-2xl" : ""}`}>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-lg font-bold tracking-tight text-[#182433]">
                        Your Class Photo
                      </h2>
                      <p className="mt-0.5 text-xs text-[#8a9098] sm:text-sm">
                        Ready to view and download
                      </p>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f1f3f5] text-[#415a77]">
                      <FiCamera size={19} />
                    </div>
                  </div>

                  {/* Photo */}
                  {photoUrl ? (
                    <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#f3f4f6]">
                      <img
                        src={photoUrl}
                        alt={`${classData.class_name || "Cooking class"} group photo`}
                        className="block h-auto max-h-[480px] w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="flex min-h-[220px] items-center justify-center rounded-2xl border border-dashed border-[#d9dde3] bg-[#fafbfc]">
                      <div className="text-center">
                        <FiCamera
                          size={30}
                          className="mx-auto text-[#a0a6ad]"
                        />

                        <p className="mt-3 text-sm font-medium text-[#667085]">
                          No photo available
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="mt-4 grid gap-2 min-[440px]:grid-cols-2">
                    <button
                      type="button"
                      onClick={handleDownload}
                      disabled={!photoUrl || downloading}
                      className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#182433] px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-[#243447] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {downloading ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                          Downloading...
                        </>
                      ) : (
                        <>
                          <FiDownload size={17} />
                          Download Photo
                        </>
                      )}
                    </button>

                    <a
                      href={SITE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#dfe4ea] bg-white px-3 py-2.5 text-sm font-semibold text-[#415a77] transition hover:bg-[#f7f8fa]"
                    >
                      Visit Website
                      <FiExternalLink size={15} />
                    </a>
                  </div>

                </section>

                {photoUrl && (
                  <section className="min-w-0 overflow-hidden rounded-2xl border border-[#e8ebef] bg-[#fafbfc]">
                    <div className="border-b border-[#e8ebef] bg-white px-4 py-4 sm:px-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff4cc] text-[#182433]">
                          <FiCopy size={18} />
                        </div>
                        <div className="min-w-0">
                          <h2 className="text-base font-bold text-[#182433]">
                            Suggested Caption
                          </h2>
                          <p className="mt-0.5 text-xs leading-5 text-[#667085]">
                            Copy this caption and share your Barcelona cooking experience.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5">
                      <p className="select-text whitespace-pre-wrap break-words text-sm leading-relaxed text-[#182433] [overflow-wrap:anywhere]">{SUGGESTED_CAPTION}</p>

                      <button
                        type="button"
                        onClick={handleCopyCaption}
                        className="mt-5 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#182433] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#243447] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#415a77]"
                      >
                        {captionStatus === "copied" ? (
                          <>
                            <FiCheck size={17} />
                            Caption Copied!
                          </>
                        ) : (
                          <>
                            <FiCopy size={17} />
                            Copy Caption
                          </>
                        )}
                      </button>
                      <p aria-live="polite" className="sr-only">
                        {captionStatus === "copied" ? "Caption copied to clipboard." : ""}
                      </p>
                      {captionStatus === "error" && (
                        <p role="alert" className="mt-2 text-xs leading-5 text-red-600">
                          Could not copy automatically. Please select and copy the caption above.
                        </p>
                      )}
                    </div>
                  </section>
                )}
              </div>

              {/* =========================
    CLEAN OFFER SECTION
========================= */}
              <section className="border-t border-[#eeeae2] bg-[#fafaf9] px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
                <div className="mx-auto w-full max-w-5xl">
                  {/* Referral Text */}
                  <p className="mb-5 text-center text-sm font-semibold italic leading-6 text-[#182433] sm:text-base">
                    Invite a friend to join Barcelona’s No. 1 Paella Cooking
                    Class and enjoy 10% off.
                  </p>

                  <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
                    {/* Booking Link */}
                    <div className="col-span-2 min-w-0 rounded-xl border border-[#e2e5e9] bg-white p-4">
                      <p className="text-xs font-medium text-[#8a9098]">
                        Booking Link
                      </p>

                      <div className="mt-2 min-w-0">
                        <p className="w-full break-words text-sm font-medium text-[#182433] [overflow-wrap:anywhere]">
                          {REFERRAL_LINK}
                        </p>

                        <button
                          type="button"
                          onClick={handleCopyLink}
                          className="mt-3 flex min-h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#182433] px-3 text-[11px] font-semibold text-white transition hover:bg-[#243447] sm:w-auto sm:px-4"
                        >
                          {referralCopied === "link" ? (
                            <>
                              <FiCheck size={13} />
                              Copied
                            </>
                          ) : (
                            <>
                              <FiCopy size={13} />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Coupon Code */}
                    <div className="min-w-0 rounded-xl border border-[#e2e5e9] bg-white p-4">
                      <p className="text-xs font-medium text-[#8a9098]">
                        Coupon Code
                      </p>

                      <p className="mt-2 break-words font-mono text-sm font-bold tracking-wider text-yellow-500">
                        {REFERRAL_CODE}
                      </p>
                    </div>

                    {/* Valid Until */}
                    <div className="min-w-0 rounded-xl border border-[#e2e5e9] bg-white p-4">
                      <p className="text-xs font-medium text-[#8a9098]">
                        Valid Until
                      </p>

                      <p className="mt-2 text-sm font-semibold text-[#182433]">
                        December 31
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* =========================
              FOOTER
          ========================= */}
          <footer className="border-t border-[#eeeae2] bg-[#fafaf9] px-5 py-5 sm:px-8">
            <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
              <p className="text-xs text-[#8a9098]">
                © {new Date().getFullYear()} Gastronomic Arts Barcelona
              </p>

              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                <a
                  href={SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#415a77] transition hover:text-[#182433]"
                >
                  Gastronomic Arts Barcelona
                </a>

                <span className="text-[#d0d3d6]">•</span>

                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#415a77] transition hover:text-[#182433]"
                >
                  @gablabbcn
                </a>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}
