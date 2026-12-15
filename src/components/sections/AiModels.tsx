import Link from "next/link";

export default function AiModels() {
  return (
    <section
      id="ai-models"
      className="py-20 md:py-28 relative z-10 scroll-mt-28 border-t border-border/60"
    >
      {" "}
      <div className="portfolio-container">
        {" "}
        <div className="">
          {" "}
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10 md:mb-12">
            {" "}
            <div className="portfolio-section-heading portfolio-section-heading--flush">
              {" "}
              <span className="portfolio-eyebrow">
                Hugging Face · Fine-Tuned Weights
              </span>{" "}
              <h2 className="portfolio-section-title">
                {" "}
                AI Models & Fine-Tunes{" "}
              </h2>{" "}
              <p className="portfolio-section-description">
                {" "}
                Domain-specific open-weight LLMs trained with Unsloth and
                quantized to 4-bit GGUF for fast local inference.{" "}
              </p>{" "}
            </div>{" "}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {" "}
              <span className="inline-block" tabIndex={0}>
                <Link
                  className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full font-semibold text-sm md:text-base transition-[transform,background-color,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary touch-manipulation select-none active:scale-[0.97] bg-primary text-primary-foreground hover:bg-primary-strong shadow-lg shadow-primary/20"
                  href="/en/models"
                >
                  Explore All Models
                  <span
                    className="inline-flex shrink-0 transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-arrow-right"
                      aria-hidden="true"
                    >
                      {" "}
                      <path d="M5 12h14"></path> <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </span>
                </Link>
              </span>
              <span className="inline-block" tabIndex={0}>
                <a
                  className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full font-semibold text-sm md:text-base transition-[transform,background-color,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary touch-manipulation select-none active:scale-[0.97] bg-foreground/5 text-foreground border border-border hover:border-border-strong hover:bg-foreground/10"
                  target="_blank"
                  rel="noreferrer"
                  href="https://huggingface.co/abdalla-3077"
                >
                  Hugging Face Profile
                  <span
                    className="inline-flex shrink-0 transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-arrow-up-right"
                      aria-hidden="true"
                    >
                      {" "}
                      <path d="M7 7h10v10"></path> <path d="M7 17 17 7"></path>
                    </svg>
                  </span>
                </a>
              </span>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className="">
          {" "}
          <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 border-b border-border pb-5 mb-10 md:mb-12">
            {" "}
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {" "}
              <span className="text-foreground font-semibold tabular-nums">
                2 Open-Weight Models
              </span>{" "}
            </p>{" "}
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {" "}
              <span className="text-foreground font-semibold tabular-nums">
                234
              </span>{" "}
              Downloads{" "}
            </p>{" "}
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {" "}
              Architecture:{" "}
              <span className="text-foreground font-semibold">
                Qwen2.5 · GGUF
              </span>{" "}
            </p>{" "}
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {" "}
              HF Hub:{" "}
              <a
                href="https://huggingface.co/abdalla-3077"
                target="_blank"
                rel="noreferrer"
                className="text-primary-strong hover:underline font-semibold"
              >
                @abdalla-3077
              </a>{" "}
            </p>{" "}
          </div>{" "}
        </div>{" "}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {" "}
          <div className="">
            {" "}
            <article className="group relative flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-card-bg p-6 md:p-8 transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-primary/45 hover:shadow-[0_20px_50px_-24px_var(--primary-glow)]">
              {" "}
              <div className="space-y-5">
                {" "}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {" "}
                  <div className="flex items-center gap-2.5">
                    {" "}
                    <span
                      aria-hidden="true"
                      className="font-mono text-sm font-semibold tabular-nums text-primary-strong"
                    >
                      01
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-foreground/5 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-cpu text-primary-strong"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M12 20v2"></path> <path d="M12 2v2"></path>{" "}
                        <path d="M17 20v2"></path> <path d="M17 2v2"></path>{" "}
                        <path d="M2 12h2"></path> <path d="M2 17h2"></path>{" "}
                        <path d="M2 7h2"></path> <path d="M20 12h2"></path>{" "}
                        <path d="M20 17h2"></path> <path d="M20 7h2"></path>{" "}
                        <path d="M7 20v2"></path> <path d="M7 2v2"></path>{" "}
                        <rect x="4" y="4" width="16" height="16" rx="2"></rect>{" "}
                        <rect x="8" y="8" width="8" height="8" rx="1"></rect>
                      </svg>
                      Creative LLM · 3B
                    </span>
                    <span className="rounded-md bg-foreground/5 px-2 py-1 font-mono text-[11px] text-muted">
                      Q4_K_M
                    </span>{" "}
                  </div>{" "}
                  <div className="flex items-center gap-3 font-mono text-xs text-muted tabular-nums">
                    {" "}
                    <span
                      className="inline-flex items-center gap-1"
                      title="downloads"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-download"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M12 15V3"></path>{" "}
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>{" "}
                        <path d="m7 10 5 5 5-5"></path>
                      </svg>
                      0
                    </span>
                    <span
                      className="inline-flex items-center gap-1"
                      title="likes"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-heart"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path>
                      </svg>
                      0
                    </span>
                    <a
                      href="https://huggingface.co/abdalla-3077/Qwen2.5-3B-NAGHAM-Lyrics-Writer-GGUF"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="NAGHAM — Egyptian Arabic Lyrics Writer — Hugging Face"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:border-primary/40 hover:text-primary-strong"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-up-right"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M7 7h10v10"></path>{" "}
                        <path d="M7 17 17 7"></path>
                      </svg>
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="space-y-2.5">
                  {" "}
                  <Link
                    className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-lg"
                    href="/en/models/qwen2-5-3b-nagham-lyrics-writer"
                  >
                    <h3 className="text-2xl md:text-[28px] font-bold tracking-tight text-foreground leading-[1.15] transition-colors group-hover:text-primary-strong">
                      {" "}
                      NAGHAM — Egyptian Arabic Lyrics Writer{" "}
                    </h3>
                  </Link>{" "}
                  <p className="text-sm md:text-[15px] text-muted leading-relaxed">
                    {" "}
                    Fine-tuned Qwen2.5-3B crafting rhymed, meter-aware song
                    lyrics in authentic Egyptian Arabic.{" "}
                  </p>{" "}
                </div>{" "}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {" "}
                  <div className="rounded-xl border border-border bg-foreground/[0.025] px-3 py-2.5">
                    {" "}
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                      {" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-cpu"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M12 20v2"></path> <path d="M12 2v2"></path>{" "}
                        <path d="M17 20v2"></path> <path d="M17 2v2"></path>{" "}
                        <path d="M2 12h2"></path> <path d="M2 17h2"></path>{" "}
                        <path d="M2 7h2"></path> <path d="M20 12h2"></path>{" "}
                        <path d="M20 17h2"></path> <path d="M20 7h2"></path>{" "}
                        <path d="M7 20v2"></path> <path d="M7 2v2"></path>{" "}
                        <rect x="4" y="4" width="16" height="16" rx="2"></rect>{" "}
                        <rect x="8" y="8" width="8" height="8" rx="1"></rect>
                      </svg>
                      Parameters{" "}
                    </div>{" "}
                    <div className="mt-1 font-mono text-sm font-bold text-foreground tabular-nums">
                      {" "}
                      3.09B{" "}
                    </div>{" "}
                  </div>{" "}
                  <div className="rounded-xl border border-border bg-foreground/[0.025] px-3 py-2.5">
                    {" "}
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                      {" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-layers"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path>{" "}
                        <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path>{" "}
                        <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path>
                      </svg>
                      Context{" "}
                    </div>{" "}
                    <div className="mt-1 font-mono text-sm font-bold text-foreground tabular-nums">
                      {" "}
                      32,768{" "}
                    </div>{" "}
                  </div>{" "}
                  <div className="rounded-xl border border-border bg-foreground/[0.025] px-3 py-2.5">
                    {" "}
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                      {" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-zap"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
                      </svg>
                      Speed{" "}
                    </div>{" "}
                    <div className="mt-1 font-mono text-sm font-bold text-foreground tabular-nums">
                      {" "}
                      32.5 tok/s{" "}
                    </div>{" "}
                  </div>{" "}
                  <div className="rounded-xl border border-border bg-foreground/[0.025] px-3 py-2.5">
                    {" "}
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                      {" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-gauge"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="m12 14 4-4"></path>{" "}
                        <path d="M3.34 19a10 10 0 1 1 17.32 0"></path>
                      </svg>
                      GGUF Size{" "}
                    </div>{" "}
                    <div className="mt-1 font-mono text-sm font-bold text-foreground tabular-nums">
                      {" "}
                      ~1.93 GB{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="rounded-xl border border-border bg-foreground/[0.02] p-4 space-y-3">
                  {" "}
                  <div className="flex items-center justify-between gap-2">
                    {" "}
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Model Power & Benchmarks
                    </span>
                    <span className="font-mono text-[11px] text-primary-strong">
                      Unsloth (SFT)
                    </span>{" "}
                  </div>{" "}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                    {" "}
                    <div className="space-y-1.5">
                      {" "}
                      <div className="flex items-center justify-between gap-2 text-xs">
                        {" "}
                        <span className="text-muted font-medium truncate">
                          Dialect Purity
                        </span>
                        <span className="font-mono font-semibold tabular-nums text-foreground">
                          97.5<span className="text-muted">%</span>
                        </span>{" "}
                      </div>{" "}
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/8">
                        {" "}
                        <div
                          className="h-full rounded-full"
                          style={{ backgroundColor: "#ff6b2c", width: "0%" }}
                        ></div>{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className="space-y-1.5">
                      {" "}
                      <div className="flex items-center justify-between gap-2 text-xs">
                        {" "}
                        <span className="text-muted font-medium truncate">
                          Lexical Diversity
                        </span>
                        <span className="font-mono font-semibold tabular-nums text-foreground">
                          87.6<span className="text-muted">%</span>
                        </span>{" "}
                      </div>{" "}
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/8">
                        {" "}
                        <div
                          className="h-full rounded-full"
                          style={{ backgroundColor: "#ff6b2c", width: "0%" }}
                        ></div>{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className="space-y-1.5">
                      {" "}
                      <div className="flex items-center justify-between gap-2 text-xs">
                        {" "}
                        <span className="text-muted font-medium truncate">
                          Overall Heuristic
                        </span>
                        <span className="font-mono font-semibold tabular-nums text-foreground">
                          81.7<span className="text-muted">%</span>
                        </span>{" "}
                      </div>{" "}
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/8">
                        {" "}
                        <div
                          className="h-full rounded-full"
                          style={{ backgroundColor: "#ff6b2c", width: "0%" }}
                        ></div>{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className="space-y-1.5">
                      {" "}
                      <div className="flex items-center justify-between gap-2 text-xs">
                        {" "}
                        <span className="text-muted font-medium truncate">
                          Rhythm & Meter
                        </span>
                        <span className="font-mono font-semibold tabular-nums text-foreground">
                          60<span className="text-muted">%</span>
                        </span>{" "}
                      </div>{" "}
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/8">
                        {" "}
                        <div
                          className="h-full rounded-full"
                          style={{ backgroundColor: "#ff6b2c", width: "0%" }}
                        ></div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/70">
                {" "}
                <button
                  type="button"
                  className="inline-flex min-h-[40px] max-w-full items-center gap-2 rounded-xl border border-border bg-foreground/[0.03] px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-primary/40 hover:text-foreground cursor-pointer"
                  aria-label="Copy Ollama Run"
                >
                  {" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-terminal shrink-0 text-primary-strong"
                    aria-hidden="true"
                  >
                    {" "}
                    <path d="M12 19h8"></path> <path d="m4 17 6-6-6-6"></path>
                  </svg>
                  <span
                    className="truncate max-w-[190px] sm:max-w-[230px]"
                    dir="ltr"
                  >
                    ollama run
                    hf.co/abdalla-3077/Qwen2.5-3B-NAGHAM-Lyrics-Writer-GGUF:Q4_K_M
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-copy shrink-0"
                    aria-hidden="true"
                  >
                    {" "}
                    <rect
                      width="14"
                      height="14"
                      x="8"
                      y="8"
                      rx="2"
                      ry="2"
                    ></rect>{" "}
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>{" "}
                  </svg>
                </button>
                <Link
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-[transform,background-color] duration-300 hover:bg-primary-strong active:scale-[0.97]"
                  href="/en/models/qwen2-5-3b-nagham-lyrics-writer"
                >
                  Model Card
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right"
                    aria-hidden="true"
                  >
                    {" "}
                    <path d="M5 12h14"></path> <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </Link>{" "}
              </div>{" "}
            </article>{" "}
          </div>{" "}
          <div className="">
            {" "}
            <article className="group relative flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-card-bg p-6 md:p-8 transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-primary/45 hover:shadow-[0_20px_50px_-24px_var(--primary-glow)]">
              {" "}
              <div className="space-y-5">
                {" "}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {" "}
                  <div className="flex items-center gap-2.5">
                    {" "}
                    <span
                      aria-hidden="true"
                      className="font-mono text-sm font-semibold tabular-nums text-primary-strong"
                    >
                      02
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-foreground/5 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-cpu text-primary-strong"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M12 20v2"></path> <path d="M12 2v2"></path>{" "}
                        <path d="M17 20v2"></path> <path d="M17 2v2"></path>{" "}
                        <path d="M2 12h2"></path> <path d="M2 17h2"></path>{" "}
                        <path d="M2 7h2"></path> <path d="M20 12h2"></path>{" "}
                        <path d="M20 17h2"></path> <path d="M20 7h2"></path>{" "}
                        <path d="M7 20v2"></path> <path d="M7 2v2"></path>{" "}
                        <rect x="4" y="4" width="16" height="16" rx="2"></rect>{" "}
                        <rect x="8" y="8" width="8" height="8" rx="1"></rect>
                      </svg>
                      Edge Domain LLM · 0.5B
                    </span>
                    <span className="rounded-md bg-foreground/5 px-2 py-1 font-mono text-[11px] text-muted">
                      Q4_K_M
                    </span>{" "}
                  </div>{" "}
                  <div className="flex items-center gap-3 font-mono text-xs text-muted tabular-nums">
                    {" "}
                    <span
                      className="inline-flex items-center gap-1"
                      title="downloads"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-download"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M12 15V3"></path>{" "}
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>{" "}
                        <path d="m7 10 5 5 5-5"></path>
                      </svg>
                      234
                    </span>
                    <span
                      className="inline-flex items-center gap-1"
                      title="likes"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-heart"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path>
                      </svg>
                      1
                    </span>
                    <a
                      href="https://huggingface.co/abdalla-3077/Qwen2.5-0.5B-Mobile-Advisor-EG-GGUF"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Mobile Advisor EG — Smartphone Specialist — Hugging Face"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:border-primary/40 hover:text-primary-strong"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-up-right"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M7 7h10v10"></path>{" "}
                        <path d="M7 17 17 7"></path>
                      </svg>
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="space-y-2.5">
                  {" "}
                  <Link
                    className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-lg"
                    href="/en/models/qwen2-5-0-5b-mobile-advisor-eg"
                  >
                    <h3 className="text-2xl md:text-[28px] font-bold tracking-tight text-foreground leading-[1.15] transition-colors group-hover:text-primary-strong">
                      {" "}
                      Mobile Advisor EG — Smartphone Specialist{" "}
                    </h3>
                  </Link>{" "}
                  <p className="text-sm md:text-[15px] text-muted leading-relaxed">
                    {" "}
                    Ultra-lightweight 400 MB Egyptian Arabic assistant
                    recommending smartphones by budget and needs.{" "}
                  </p>{" "}
                </div>{" "}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {" "}
                  <div className="rounded-xl border border-border bg-foreground/[0.025] px-3 py-2.5">
                    {" "}
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                      {" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-cpu"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M12 20v2"></path> <path d="M12 2v2"></path>{" "}
                        <path d="M17 20v2"></path> <path d="M17 2v2"></path>{" "}
                        <path d="M2 12h2"></path> <path d="M2 17h2"></path>{" "}
                        <path d="M2 7h2"></path> <path d="M20 12h2"></path>{" "}
                        <path d="M20 17h2"></path> <path d="M20 7h2"></path>{" "}
                        <path d="M7 20v2"></path> <path d="M7 2v2"></path>{" "}
                        <rect x="4" y="4" width="16" height="16" rx="2"></rect>{" "}
                        <rect x="8" y="8" width="8" height="8" rx="1"></rect>
                      </svg>
                      Parameters{" "}
                    </div>{" "}
                    <div className="mt-1 font-mono text-sm font-bold text-foreground tabular-nums">
                      {" "}
                      0.49B{" "}
                    </div>{" "}
                  </div>{" "}
                  <div className="rounded-xl border border-border bg-foreground/[0.025] px-3 py-2.5">
                    {" "}
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                      {" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-layers"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path>{" "}
                        <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path>{" "}
                        <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path>
                      </svg>
                      Context{" "}
                    </div>{" "}
                    <div className="mt-1 font-mono text-sm font-bold text-foreground tabular-nums">
                      {" "}
                      32,768{" "}
                    </div>{" "}
                  </div>{" "}
                  <div className="rounded-xl border border-border bg-foreground/[0.025] px-3 py-2.5">
                    {" "}
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                      {" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-zap"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
                      </svg>
                      Speed{" "}
                    </div>{" "}
                    <div className="mt-1 font-mono text-sm font-bold text-foreground tabular-nums">
                      {" "}
                      65+ tok/s (CPU){" "}
                    </div>{" "}
                  </div>{" "}
                  <div className="rounded-xl border border-border bg-foreground/[0.025] px-3 py-2.5">
                    {" "}
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                      {" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-gauge"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="m12 14 4-4"></path>{" "}
                        <path d="M3.34 19a10 10 0 1 1 17.32 0"></path>
                      </svg>
                      GGUF Size{" "}
                    </div>{" "}
                    <div className="mt-1 font-mono text-sm font-bold text-foreground tabular-nums">
                      {" "}
                      ~400 MB{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="rounded-xl border border-border bg-foreground/[0.02] p-4 space-y-3">
                  {" "}
                  <div className="flex items-center justify-between gap-2">
                    {" "}
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Model Power & Benchmarks
                    </span>
                    <span className="font-mono text-[11px] text-primary-strong">
                      Unsloth (SFT)
                    </span>{" "}
                  </div>{" "}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                    {" "}
                    <div className="space-y-1.5">
                      {" "}
                      <div className="flex items-center justify-between gap-2 text-xs">
                        {" "}
                        <span className="text-muted font-medium truncate">
                          Edge Efficiency
                        </span>
                        <span className="font-mono font-semibold tabular-nums text-foreground">
                          98<span className="text-muted">%</span>
                        </span>{" "}
                      </div>{" "}
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/8">
                        {" "}
                        <div
                          className="h-full rounded-full"
                          style={{ backgroundColor: "#22d3ee", width: "0%" }}
                        ></div>{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className="space-y-1.5">
                      {" "}
                      <div className="flex items-center justify-between gap-2 text-xs">
                        {" "}
                        <span className="text-muted font-medium truncate">
                          Low-RAM Portability
                        </span>
                        <span className="font-mono font-semibold tabular-nums text-foreground">
                          99<span className="text-muted">%</span>
                        </span>{" "}
                      </div>{" "}
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/8">
                        {" "}
                        <div
                          className="h-full rounded-full"
                          style={{ backgroundColor: "#22d3ee", width: "0%" }}
                        ></div>{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className="space-y-1.5">
                      {" "}
                      <div className="flex items-center justify-between gap-2 text-xs">
                        {" "}
                        <span className="text-muted font-medium truncate">
                          Egyptian Dialect Fit
                        </span>
                        <span className="font-mono font-semibold tabular-nums text-foreground">
                          90<span className="text-muted">%</span>
                        </span>{" "}
                      </div>{" "}
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/8">
                        {" "}
                        <div
                          className="h-full rounded-full"
                          style={{ backgroundColor: "#22d3ee", width: "0%" }}
                        ></div>{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className="space-y-1.5">
                      {" "}
                      <div className="flex items-center justify-between gap-2 text-xs">
                        {" "}
                        <span className="text-muted font-medium truncate">
                          Budget & Needs Routing
                        </span>
                        <span className="font-mono font-semibold tabular-nums text-foreground">
                          84<span className="text-muted">%</span>
                        </span>{" "}
                      </div>{" "}
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/8">
                        {" "}
                        <div
                          className="h-full rounded-full"
                          style={{ backgroundColor: "#22d3ee", width: "0%" }}
                        ></div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/70">
                {" "}
                <button
                  type="button"
                  className="inline-flex min-h-[40px] max-w-full items-center gap-2 rounded-xl border border-border bg-foreground/[0.03] px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-primary/40 hover:text-foreground cursor-pointer"
                  aria-label="Copy Ollama Run"
                >
                  {" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-terminal shrink-0 text-primary-strong"
                    aria-hidden="true"
                  >
                    {" "}
                    <path d="M12 19h8"></path> <path d="m4 17 6-6-6-6"></path>
                  </svg>
                  <span
                    className="truncate max-w-[190px] sm:max-w-[230px]"
                    dir="ltr"
                  >
                    ollama run
                    hf.co/abdalla-3077/Qwen2.5-0.5B-Mobile-Advisor-EG-GGUF:Q4_K_M
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-copy shrink-0"
                    aria-hidden="true"
                  >
                    {" "}
                    <rect
                      width="14"
                      height="14"
                      x="8"
                      y="8"
                      rx="2"
                      ry="2"
                    ></rect>{" "}
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>{" "}
                  </svg>
                </button>
                <Link
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-[transform,background-color] duration-300 hover:bg-primary-strong active:scale-[0.97]"
                  href="/en/models/qwen2-5-0-5b-mobile-advisor-eg"
                >
                  Model Card
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right"
                    aria-hidden="true"
                  >
                    {" "}
                    <path d="M5 12h14"></path> <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </Link>{" "}
              </div>{" "}
            </article>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
