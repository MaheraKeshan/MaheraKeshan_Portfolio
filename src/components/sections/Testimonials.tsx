"use client";

import Link from "next/link";
import { useState } from "react";

const COUNT = 5;

export default function Testimonials() {
  const [active, setActive] = useState(0);

  // Roving keyboard support for the tab deck: arrows / Home / End move, Enter / Space select.
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (i + 1) % COUNT
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (i - 1 + COUNT) % COUNT
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? COUNT - 1
              : e.key === "Enter" || e.key === " "
                ? i
                : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`tm-tab-${next}`)?.focus();
  };

  return (
    <section
      id="testimonials"
      className="tm-section scroll-mt-28 relative z-10"
      aria-label="Testimonials"
    >
      {" "}
      <div className="portfolio-container">
        {" "}
        <div className="portfolio-section-heading">
          {" "}
          <span className="portfolio-eyebrow">Testimonials</span>{" "}
          <h2 className="portfolio-section-title">
            {" "}
            What clients say about working with me{" "}
          </h2>{" "}
        </div>{" "}
        <div className="">
          {" "}
          <div
            role="tablist"
            aria-label="Testimonials"
            className="tm-deck"
            style={{ "--tm-count": "5" }}
          >
            {" "}
            <div
              role="tab"
              id="tm-tab-0"
              aria-selected={active === 0}
              aria-controls="tm-panel-0"
              tabIndex={active === 0 ? 0 : -1}
              data-tone="0"
              className={active === 0 ? "tm-card is-active" : "tm-card"}
              onClick={() => setActive(0)}
              onKeyDown={(e) => onKey(e, 0)}
            >
              {" "}
              <div className="tm-pill" aria-hidden="true">
                {" "}
                <span className="tm-pill-label-wrap">
                  <span className="tm-pill-name">Ghaida</span>
                </span>
                <span
                  className="tm-pill-meta-mobile"
                  dir="ltr"
                  aria-hidden="true"
                >
                  01
                </span>
                <span className="tm-pill-avatar">
                  <span className="tm-avatar-fallback" aria-hidden="true">
                    GH
                  </span>
                  <img
                    alt=""
                    loading="lazy"
                    decoding="async"
                    data-nimg="fill"
                    className="tm-avatar-img"
                    style={{
                      position: "absolute",
                      height: "100%",
                      width: "100%",
                      left: "0",
                      top: "0",
                      right: "0",
                      bottom: "0",
                      color: "transparent",
                    }}
                    src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065447/portfolio/testimonials/b95783c1612af0b86269017ed9c728b9.png"
                  />
                </span>{" "}
              </div>{" "}
              <div
                id="tm-panel-0"
                role="tabpanel"
                aria-labelledby="tm-tab-0"
                aria-hidden={active !== 0}
                className="tm-card-accordion"
              >
                {" "}
                <div className="tm-card-accordion-inner">
                  {" "}
                  <div className="tm-card-expanded">
                    {" "}
                    <div className="tm-card-top">
                      {" "}
                      <svg
                        width="30"
                        height="24"
                        viewBox="0 0 30 24"
                        fill="none"
                        aria-hidden="true"
                        className="tm-quote-mark"
                      >
                        {" "}
                        <path
                          d="M12.6 0H5.4C2.42 0 0 2.42 0 5.4V12.6C0 14.59 1.61 16.2 3.6 16.2H7.2V17.4C7.2 19.39 5.59 21 3.6 21H2.4C1.57 21 0.9 21.67 0.9 22.5C0.9 23.33 1.57 24 2.4 24H3.6C7.24 24 10.2 21.04 10.2 17.4V5.4C10.2 2.42 12.6 0 12.6 0ZM29.4 0H22.2C19.22 0 16.8 2.42 16.8 5.4V12.6C16.8 14.59 18.41 16.2 20.4 16.2H24V17.4C24 19.39 22.39 21 20.4 21H19.2C18.37 21 17.7 21.67 17.7 22.5C17.7 23.33 18.37 24 19.2 24H20.4C24.04 24 27 21.04 27 17.4V5.4C27 2.42 29.4 0 29.4 0Z"
                          fill="currentColor"
                        ></path>
                      </svg>
                      <span className="tm-card-counter" dir="ltr">
                        01 / 05
                      </span>{" "}
                    </div>{" "}
                    <div className="tm-quote-scroll">
                      {" "}
                      <blockquote className="tm-card-quote is-long">
                        {" "}
                        Frankly, I want to thank you for your hard work on the
                        bot. Your work is clearly organized and professional.
                        Dealing with the bot is very comfortable and enjoyable.
                        It responds quickly without confusion, showing how well
                        you understand your work. I haven't seen such organized
                        work in a long time. You deserve every word of thanks
                        and trust because what you did is not simple. God
                        strengthen you and give you wellness, and we await even
                        stronger things from you. May God always grant you
                        success.{" "}
                      </blockquote>{" "}
                    </div>{" "}
                    <div className="tm-card-bottom">
                      {" "}
                      <div
                        className="tm-card-divider"
                        style={{ transformOrigin: "0% 50%", transform: "none" }}
                      ></div>{" "}
                      <div className="tm-card-footer">
                        {" "}
                        <div className="tm-card-author">
                          {" "}
                          <span className="tm-card-avatar">
                            <span
                              className="tm-avatar-fallback"
                              aria-hidden="true"
                            >
                              GH
                            </span>
                            <img
                              alt=""
                              loading="lazy"
                              decoding="async"
                              data-nimg="fill"
                              className="tm-avatar-img"
                              style={{
                                position: "absolute",
                                height: "100%",
                                width: "100%",
                                left: "0",
                                top: "0",
                                right: "0",
                                bottom: "0",
                                color: "transparent",
                              }}
                              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065447/portfolio/testimonials/b95783c1612af0b86269017ed9c728b9.png"
                            />
                          </span>{" "}
                          <div className="tm-card-author-meta">
                            {" "}
                            <span className="tm-card-author-name">Ghaida</span>
                            <span className="tm-card-author-role">
                              <span>Client</span>
                              <span aria-hidden="true"> · </span>
                              <Link
                                tabIndex={0}
                                className="tm-card-project-link"
                                href="/en/projects/timer-bot"
                              >
                                <span>Study Timer Bot</span>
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
                                  className="lucide lucide-arrow-up-right tm-card-project-icon"
                                  aria-hidden="true"
                                >
                                  {" "}
                                  <path d="M7 7h10v10"></path>{" "}
                                  <path d="M7 17 17 7"></path>
                                </svg>
                              </Link>
                            </span>{" "}
                          </div>{" "}
                        </div>{" "}
                        <div
                          className="tm-card-stars"
                          role="img"
                          aria-label="5 / 5"
                        >
                          {" "}
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div
              role="tab"
              id="tm-tab-1"
              aria-selected={active === 1}
              aria-controls="tm-panel-1"
              tabIndex={active === 1 ? 0 : -1}
              data-tone="1"
              className={active === 1 ? "tm-card is-active" : "tm-card"}
              onClick={() => setActive(1)}
              onKeyDown={(e) => onKey(e, 1)}
            >
              {" "}
              <div className="tm-pill" aria-hidden="false">
                {" "}
                <span className="tm-pill-label-wrap">
                  <span className="tm-pill-name">Mohamed</span>
                </span>
                <span
                  className="tm-pill-meta-mobile"
                  dir="ltr"
                  aria-hidden="true"
                >
                  02
                </span>
                <span className="tm-pill-avatar">
                  <span className="tm-avatar-fallback" aria-hidden="true">
                    MO
                  </span>
                  <img
                    alt=""
                    loading="lazy"
                    decoding="async"
                    data-nimg="fill"
                    className="tm-avatar-img"
                    style={{
                      position: "absolute",
                      height: "100%",
                      width: "100%",
                      left: "0",
                      top: "0",
                      right: "0",
                      bottom: "0",
                      color: "transparent",
                    }}
                    src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065696/portfolio/testimonials/a-5d03e38dba04e6f72946e40ea3f760f5.gif"
                  />
                </span>{" "}
              </div>{" "}
              <div
                id="tm-panel-1"
                role="tabpanel"
                aria-labelledby="tm-tab-1"
                aria-hidden={active !== 1}
                className="tm-card-accordion"
              >
                {" "}
                <div className="tm-card-accordion-inner">
                  {" "}
                  <div className="tm-card-expanded">
                    {" "}
                    <div className="tm-card-top">
                      {" "}
                      <svg
                        width="30"
                        height="24"
                        viewBox="0 0 30 24"
                        fill="none"
                        aria-hidden="true"
                        className="tm-quote-mark"
                      >
                        {" "}
                        <path
                          d="M12.6 0H5.4C2.42 0 0 2.42 0 5.4V12.6C0 14.59 1.61 16.2 3.6 16.2H7.2V17.4C7.2 19.39 5.59 21 3.6 21H2.4C1.57 21 0.9 21.67 0.9 22.5C0.9 23.33 1.57 24 2.4 24H3.6C7.24 24 10.2 21.04 10.2 17.4V5.4C10.2 2.42 12.6 0 12.6 0ZM29.4 0H22.2C19.22 0 16.8 2.42 16.8 5.4V12.6C16.8 14.59 18.41 16.2 20.4 16.2H24V17.4C24 19.39 22.39 21 20.4 21H19.2C18.37 21 17.7 21.67 17.7 22.5C17.7 23.33 18.37 24 19.2 24H20.4C24.04 24 27 21.04 27 17.4V5.4C27 2.42 29.4 0 29.4 0Z"
                          fill="currentColor"
                        ></path>
                      </svg>
                      <span className="tm-card-counter" dir="ltr">
                        02 / 05
                      </span>{" "}
                    </div>{" "}
                    <div className="tm-quote-scroll">
                      {" "}
                      <blockquote className="tm-card-quote is-short">
                        {" "}
                        Speedy in execution, without any thoughts, I recommend
                        dealing with him{" "}
                      </blockquote>{" "}
                    </div>{" "}
                    <div className="tm-card-bottom">
                      {" "}
                      <div
                        className="tm-card-divider"
                        style={{
                          transformOrigin: "0% 50%",
                          transform: "scaleX(0)",
                        }}
                      ></div>{" "}
                      <div className="tm-card-footer">
                        {" "}
                        <div className="tm-card-author">
                          {" "}
                          <span className="tm-card-avatar">
                            <span
                              className="tm-avatar-fallback"
                              aria-hidden="true"
                            >
                              MO
                            </span>
                            <img
                              alt=""
                              loading="lazy"
                              decoding="async"
                              data-nimg="fill"
                              className="tm-avatar-img"
                              style={{
                                position: "absolute",
                                height: "100%",
                                width: "100%",
                                left: "0",
                                top: "0",
                                right: "0",
                                bottom: "0",
                                color: "transparent",
                              }}
                              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065696/portfolio/testimonials/a-5d03e38dba04e6f72946e40ea3f760f5.gif"
                            />
                          </span>{" "}
                          <div className="tm-card-author-meta">
                            {" "}
                            <span className="tm-card-author-name">Mohamed</span>
                            <span className="tm-card-author-role">
                              <span>Client</span>
                            </span>{" "}
                          </div>{" "}
                        </div>{" "}
                        <div
                          className="tm-card-stars"
                          role="img"
                          aria-label="5 / 5"
                        >
                          {" "}
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div
              role="tab"
              id="tm-tab-2"
              aria-selected={active === 2}
              aria-controls="tm-panel-2"
              tabIndex={active === 2 ? 0 : -1}
              data-tone="2"
              className={active === 2 ? "tm-card is-active" : "tm-card"}
              onClick={() => setActive(2)}
              onKeyDown={(e) => onKey(e, 2)}
            >
              {" "}
              <div className="tm-pill" aria-hidden="false">
                {" "}
                <span className="tm-pill-label-wrap">
                  <span className="tm-pill-name">Ghaida</span>
                </span>
                <span
                  className="tm-pill-meta-mobile"
                  dir="ltr"
                  aria-hidden="true"
                >
                  03
                </span>
                <span className="tm-pill-avatar">
                  <span className="tm-avatar-fallback" aria-hidden="true">
                    GH
                  </span>
                  <img
                    alt=""
                    loading="lazy"
                    decoding="async"
                    data-nimg="fill"
                    className="tm-avatar-img"
                    style={{
                      position: "absolute",
                      height: "100%",
                      width: "100%",
                      left: "0",
                      top: "0",
                      right: "0",
                      bottom: "0",
                      color: "transparent",
                    }}
                    src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065543/portfolio/testimonials/image.png"
                  />
                </span>{" "}
              </div>{" "}
              <div
                id="tm-panel-2"
                role="tabpanel"
                aria-labelledby="tm-tab-2"
                aria-hidden={active !== 2}
                className="tm-card-accordion"
              >
                {" "}
                <div className="tm-card-accordion-inner">
                  {" "}
                  <div className="tm-card-expanded">
                    {" "}
                    <div className="tm-card-top">
                      {" "}
                      <svg
                        width="30"
                        height="24"
                        viewBox="0 0 30 24"
                        fill="none"
                        aria-hidden="true"
                        className="tm-quote-mark"
                      >
                        {" "}
                        <path
                          d="M12.6 0H5.4C2.42 0 0 2.42 0 5.4V12.6C0 14.59 1.61 16.2 3.6 16.2H7.2V17.4C7.2 19.39 5.59 21 3.6 21H2.4C1.57 21 0.9 21.67 0.9 22.5C0.9 23.33 1.57 24 2.4 24H3.6C7.24 24 10.2 21.04 10.2 17.4V5.4C10.2 2.42 12.6 0 12.6 0ZM29.4 0H22.2C19.22 0 16.8 2.42 16.8 5.4V12.6C16.8 14.59 18.41 16.2 20.4 16.2H24V17.4C24 19.39 22.39 21 20.4 21H19.2C18.37 21 17.7 21.67 17.7 22.5C17.7 23.33 18.37 24 19.2 24H20.4C24.04 24 27 21.04 27 17.4V5.4C27 2.42 29.4 0 29.4 0Z"
                          fill="currentColor"
                        ></path>
                      </svg>
                      <span className="tm-card-counter" dir="ltr">
                        03 / 05
                      </span>{" "}
                    </div>{" "}
                    <div className="tm-quote-scroll">
                      {" "}
                      <blockquote className="tm-card-quote is-long">
                        {" "}
                        Thank you for your work on the quiz bot. In just five
                        days, you delivered organized work and it's clear you
                        put real effort into it. The bot runs efficiently with
                        no issues, and the formatting is clean and professional.
                        Your commitment, response speed, and execution were
                        excellent. My experience with you was very positive and
                        I recommend working with you with full confidence. Thank
                        you for the effort and high level of delivery.{" "}
                      </blockquote>{" "}
                    </div>{" "}
                    <div className="tm-card-bottom">
                      {" "}
                      <div
                        className="tm-card-divider"
                        style={{
                          transformOrigin: "0% 50%",
                          transform: "scaleX(0)",
                        }}
                      ></div>{" "}
                      <div className="tm-card-footer">
                        {" "}
                        <div className="tm-card-author">
                          {" "}
                          <span className="tm-card-avatar">
                            <span
                              className="tm-avatar-fallback"
                              aria-hidden="true"
                            >
                              GH
                            </span>
                            <img
                              alt=""
                              loading="lazy"
                              decoding="async"
                              data-nimg="fill"
                              className="tm-avatar-img"
                              style={{
                                position: "absolute",
                                height: "100%",
                                width: "100%",
                                left: "0",
                                top: "0",
                                right: "0",
                                bottom: "0",
                                color: "transparent",
                              }}
                              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065543/portfolio/testimonials/image.png"
                            />
                          </span>{" "}
                          <div className="tm-card-author-meta">
                            {" "}
                            <span className="tm-card-author-name">Ghaida</span>
                            <span className="tm-card-author-role">
                              <span>Client</span>
                              <span aria-hidden="true"> · </span>
                              <Link
                                tabIndex={-1}
                                className="tm-card-project-link"
                                href="/en/projects/quizmaster-bot"
                              >
                                <span>QuizMaster Bot</span>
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
                                  className="lucide lucide-arrow-up-right tm-card-project-icon"
                                  aria-hidden="true"
                                >
                                  {" "}
                                  <path d="M7 7h10v10"></path>{" "}
                                  <path d="M7 17 17 7"></path>
                                </svg>
                              </Link>
                            </span>{" "}
                          </div>{" "}
                        </div>{" "}
                        <div
                          className="tm-card-stars"
                          role="img"
                          aria-label="5 / 5"
                        >
                          {" "}
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div
              role="tab"
              id="tm-tab-3"
              aria-selected={active === 3}
              aria-controls="tm-panel-3"
              tabIndex={active === 3 ? 0 : -1}
              data-tone="3"
              className={active === 3 ? "tm-card is-active" : "tm-card"}
              onClick={() => setActive(3)}
              onKeyDown={(e) => onKey(e, 3)}
            >
              {" "}
              <div className="tm-pill" aria-hidden="false">
                {" "}
                <span className="tm-pill-label-wrap">
                  <span className="tm-pill-name">F1 (Yasser)</span>
                </span>
                <span
                  className="tm-pill-meta-mobile"
                  dir="ltr"
                  aria-hidden="true"
                >
                  04
                </span>
                <span className="tm-pill-avatar">
                  <span className="tm-avatar-fallback" aria-hidden="true">
                    FY
                  </span>
                  <img
                    alt=""
                    loading="lazy"
                    decoding="async"
                    data-nimg="fill"
                    className="tm-avatar-img"
                    style={{
                      position: "absolute",
                      height: "100%",
                      width: "100%",
                      left: "0",
                      top: "0",
                      right: "0",
                      bottom: "0",
                      color: "transparent",
                    }}
                    src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065433/portfolio/testimonials/b93b614fa0cbb4522c056adcaac3ec73.png"
                  />
                </span>{" "}
              </div>{" "}
              <div
                id="tm-panel-3"
                role="tabpanel"
                aria-labelledby="tm-tab-3"
                aria-hidden={active !== 3}
                className="tm-card-accordion"
              >
                {" "}
                <div className="tm-card-accordion-inner">
                  {" "}
                  <div className="tm-card-expanded">
                    {" "}
                    <div className="tm-card-top">
                      {" "}
                      <svg
                        width="30"
                        height="24"
                        viewBox="0 0 30 24"
                        fill="none"
                        aria-hidden="true"
                        className="tm-quote-mark"
                      >
                        {" "}
                        <path
                          d="M12.6 0H5.4C2.42 0 0 2.42 0 5.4V12.6C0 14.59 1.61 16.2 3.6 16.2H7.2V17.4C7.2 19.39 5.59 21 3.6 21H2.4C1.57 21 0.9 21.67 0.9 22.5C0.9 23.33 1.57 24 2.4 24H3.6C7.24 24 10.2 21.04 10.2 17.4V5.4C10.2 2.42 12.6 0 12.6 0ZM29.4 0H22.2C19.22 0 16.8 2.42 16.8 5.4V12.6C16.8 14.59 18.41 16.2 20.4 16.2H24V17.4C24 19.39 22.39 21 20.4 21H19.2C18.37 21 17.7 21.67 17.7 22.5C17.7 23.33 18.37 24 19.2 24H20.4C24.04 24 27 21.04 27 17.4V5.4C27 2.42 29.4 0 29.4 0Z"
                          fill="currentColor"
                        ></path>
                      </svg>
                      <span className="tm-card-counter" dir="ltr">
                        04 / 05
                      </span>{" "}
                    </div>{" "}
                    <div className="tm-quote-scroll">
                      {" "}
                      <blockquote className="tm-card-quote is-xlong">
                        {" "}
                        Honestly, words fail to describe you, my dear Abdou.
                        Thank you so much for this masterpiece you delivered. I
                        genuinely didn't find a single mistake — you excelled in
                        programming the bot from every angle. Whether it was the
                        work itself, your professional and kind communication
                        style, or your cooperation with us on every detail.
                        Every request we threw at you, even if it seemed
                        difficult or near impossible, you didn't hesitate for a
                        moment — you'd implement it effortlessly as if it were
                        nothing. I honestly don't know how you managed all of
                        this… maybe it really is magic like you said 😄 All the
                        thanks and appreciation for this amazing effort, we are
                        truly proud to have worked with you. May God always
                        grant you success in every step.{" "}
                      </blockquote>{" "}
                    </div>{" "}
                    <div className="tm-card-bottom">
                      {" "}
                      <div
                        className="tm-card-divider"
                        style={{
                          transformOrigin: "0% 50%",
                          transform: "scaleX(0)",
                        }}
                      ></div>{" "}
                      <div className="tm-card-footer">
                        {" "}
                        <div className="tm-card-author">
                          {" "}
                          <span className="tm-card-avatar">
                            <span
                              className="tm-avatar-fallback"
                              aria-hidden="true"
                            >
                              FY
                            </span>
                            <img
                              alt=""
                              loading="lazy"
                              decoding="async"
                              data-nimg="fill"
                              className="tm-avatar-img"
                              style={{
                                position: "absolute",
                                height: "100%",
                                width: "100%",
                                left: "0",
                                top: "0",
                                right: "0",
                                bottom: "0",
                                color: "transparent",
                              }}
                              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065433/portfolio/testimonials/b93b614fa0cbb4522c056adcaac3ec73.png"
                            />
                          </span>{" "}
                          <div className="tm-card-author-meta">
                            {" "}
                            <span className="tm-card-author-name">
                              F1 (Yasser)
                            </span>
                            <span className="tm-card-author-role">
                              <span>Client</span>
                              <span aria-hidden="true"> · </span>
                              <Link
                                tabIndex={-1}
                                className="tm-card-project-link"
                                href="/en/projects/study-system"
                              >
                                <span>Study System</span>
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
                                  className="lucide lucide-arrow-up-right tm-card-project-icon"
                                  aria-hidden="true"
                                >
                                  {" "}
                                  <path d="M7 7h10v10"></path>{" "}
                                  <path d="M7 17 17 7"></path>
                                </svg>
                              </Link>
                            </span>{" "}
                          </div>{" "}
                        </div>{" "}
                        <div
                          className="tm-card-stars"
                          role="img"
                          aria-label="5 / 5"
                        >
                          {" "}
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div
              role="tab"
              id="tm-tab-4"
              aria-selected={active === 4}
              aria-controls="tm-panel-4"
              tabIndex={active === 4 ? 0 : -1}
              data-tone="4"
              className={active === 4 ? "tm-card is-active" : "tm-card"}
              onClick={() => setActive(4)}
              onKeyDown={(e) => onKey(e, 4)}
            >
              {" "}
              <div className="tm-pill" aria-hidden="false">
                {" "}
                <span className="tm-pill-label-wrap">
                  <span className="tm-pill-name">Hadi</span>
                </span>
                <span
                  className="tm-pill-meta-mobile"
                  dir="ltr"
                  aria-hidden="true"
                >
                  05
                </span>
                <span className="tm-pill-avatar">
                  <span className="tm-avatar-fallback" aria-hidden="true">
                    HA
                  </span>
                  <img
                    alt=""
                    loading="lazy"
                    decoding="async"
                    data-nimg="fill"
                    className="tm-avatar-img"
                    style={{
                      position: "absolute",
                      height: "100%",
                      width: "100%",
                      left: "0",
                      top: "0",
                      right: "0",
                      bottom: "0",
                      color: "transparent",
                    }}
                    src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065642/portfolio/testimonials/ef5095e62eb0ab36ba803b76fc921386.png"
                  />
                </span>{" "}
              </div>{" "}
              <div
                id="tm-panel-4"
                role="tabpanel"
                aria-labelledby="tm-tab-4"
                aria-hidden={active !== 4}
                className="tm-card-accordion"
              >
                {" "}
                <div className="tm-card-accordion-inner">
                  {" "}
                  <div className="tm-card-expanded">
                    {" "}
                    <div className="tm-card-top">
                      {" "}
                      <svg
                        width="30"
                        height="24"
                        viewBox="0 0 30 24"
                        fill="none"
                        aria-hidden="true"
                        className="tm-quote-mark"
                      >
                        {" "}
                        <path
                          d="M12.6 0H5.4C2.42 0 0 2.42 0 5.4V12.6C0 14.59 1.61 16.2 3.6 16.2H7.2V17.4C7.2 19.39 5.59 21 3.6 21H2.4C1.57 21 0.9 21.67 0.9 22.5C0.9 23.33 1.57 24 2.4 24H3.6C7.24 24 10.2 21.04 10.2 17.4V5.4C10.2 2.42 12.6 0 12.6 0ZM29.4 0H22.2C19.22 0 16.8 2.42 16.8 5.4V12.6C16.8 14.59 18.41 16.2 20.4 16.2H24V17.4C24 19.39 22.39 21 20.4 21H19.2C18.37 21 17.7 21.67 17.7 22.5C17.7 23.33 18.37 24 19.2 24H20.4C24.04 24 27 21.04 27 17.4V5.4C27 2.42 29.4 0 29.4 0Z"
                          fill="currentColor"
                        ></path>
                      </svg>
                      <span className="tm-card-counter" dir="ltr">
                        05 / 05
                      </span>{" "}
                    </div>{" "}
                    <div className="tm-quote-scroll">
                      {" "}
                      <blockquote className="tm-card-quote is-medium">
                        {" "}
                        Frankly, brother Abdalla, you are very creative, and I
                        did not expect the speed of execution and accuracy of
                        work to be this strong. You deserve more than this
                        rating.{" "}
                      </blockquote>{" "}
                    </div>{" "}
                    <div className="tm-card-bottom">
                      {" "}
                      <div
                        className="tm-card-divider"
                        style={{
                          transformOrigin: "0% 50%",
                          transform: "scaleX(0)",
                        }}
                      ></div>{" "}
                      <div className="tm-card-footer">
                        {" "}
                        <div className="tm-card-author">
                          {" "}
                          <span className="tm-card-avatar">
                            <span
                              className="tm-avatar-fallback"
                              aria-hidden="true"
                            >
                              HA
                            </span>
                            <img
                              alt=""
                              loading="lazy"
                              decoding="async"
                              data-nimg="fill"
                              className="tm-avatar-img"
                              style={{
                                position: "absolute",
                                height: "100%",
                                width: "100%",
                                left: "0",
                                top: "0",
                                right: "0",
                                bottom: "0",
                                color: "transparent",
                              }}
                              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065642/portfolio/testimonials/ef5095e62eb0ab36ba803b76fc921386.png"
                            />
                          </span>{" "}
                          <div className="tm-card-author-meta">
                            {" "}
                            <span className="tm-card-author-name">Hadi</span>
                            <span className="tm-card-author-role">
                              <span>Client</span>
                              <span aria-hidden="true"> · </span>
                              <Link
                                tabIndex={-1}
                                className="tm-card-project-link"
                                href="/en/projects/hifx-bot"
                              >
                                <span>HIFX Bot</span>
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
                                  className="lucide lucide-arrow-up-right tm-card-project-icon"
                                  aria-hidden="true"
                                >
                                  {" "}
                                  <path d="M7 7h10v10"></path>{" "}
                                  <path d="M7 17 17 7"></path>
                                </svg>
                              </Link>
                            </span>{" "}
                          </div>{" "}
                        </div>{" "}
                        <div
                          className="tm-card-stars"
                          role="img"
                          aria-label="5 / 5"
                        >
                          {" "}
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>
                          <span className="tm-card-star is-on">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              {" "}
                              <path
                                d="M7 0.75L8.88 4.56L13.09 5.17L10.04 8.14L10.76 12.33L7 10.35L3.24 12.33L3.96 8.14L0.91 5.17L5.12 4.56L7 0.75Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </span>{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
