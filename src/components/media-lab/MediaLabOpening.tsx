"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { getOpeningQuestionDuration, HOME_OPENING_FAILSAFE_MS } from "@/lib/homeOpening";
import type { HomeQuestion } from "@/lib/homeQuestions";
import { getMediaLabQuestionPool, getRandomMediaLabQuestion, mediaLabQuestions } from "@/lib/mediaLabQuestions";

type Phase = "intro" | "out" | "ready";

export function MediaLabOpening({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("intro");
  const question = useRef<HomeQuestion | null>(null);
  const content = useRef<HTMLDivElement>(null);
  const failsafe = useRef(0);
  const finish = useCallback(() => {
    window.clearTimeout(failsafe.current);
    document.documentElement.dataset.mediaLabOpening = "ready";
    if (content.current) content.current.inert = false;
    setPhase("ready");
  }, []);
  const reveal = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) finish();
    else setPhase(previous => previous === "intro" ? "out" : previous);
  }, [finish]);
  const prepareQuestion = useCallback((selected: HomeQuestion) => {
    const root = document.documentElement;
    if (root.dataset.mediaLabQuestion) root.style.removeProperty(`--media-lab-question-${root.dataset.mediaLabQuestion}`);
    question.current = selected;
    root.dataset.mediaLabQuestion = String(selected.id);
    root.style.setProperty(`--media-lab-question-${selected.id}`, "block");
    root.dataset.mediaLabOpening = "intro";
    if (content.current) content.current.inert = true;
    window.clearTimeout(failsafe.current);
    failsafe.current = window.setTimeout(finish, HOME_OPENING_FAILSAFE_MS);
  }, [finish]);
  const showQuestion = useCallback((selected: HomeQuestion) => {
    prepareQuestion(selected);
    setPhase("intro");
  }, [prepareQuestion]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    window.clearTimeout(Number(root.dataset.mediaLabOpeningTimer));
    delete root.dataset.mediaLabOpeningTimer;
    const pathname = window.location.pathname;
    const prepared = getMediaLabQuestionPool(pathname).find(item => String(item.id) === root.dataset.mediaLabQuestion);
    prepareQuestion(question.current ?? prepared ?? getRandomMediaLabQuestion(pathname));
    const contentElement = content.current;
    return () => {
      window.clearTimeout(failsafe.current);
      if (root.dataset.mediaLabQuestion) root.style.removeProperty(`--media-lab-question-${root.dataset.mediaLabQuestion}`);
      delete root.dataset.mediaLabQuestion;
      delete root.dataset.mediaLabOpening;
      if (contentElement) contentElement.inert = false;
    };
  }, [prepareQuestion]);

  useEffect(() => {
    document.documentElement.dataset.mediaLabOpening = phase;
    if (phase === "ready") return;
    const duration = phase === "intro" ? getOpeningQuestionDuration(question.current!) : 450;
    const timer = window.setTimeout(phase === "intro" ? reveal : finish, duration);
    return () => window.clearTimeout(timer);
  }, [phase, reveal, finish]);

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Tab") finish();
      else if (event.key === "Escape") reveal();
    };
    const pageshow = (event: PageTransitionEvent) => {
      if (event.persisted) showQuestion(getRandomMediaLabQuestion(window.location.pathname));
    };
    document.addEventListener("slbh-media-lab-opening-skip", finish);
    document.addEventListener("keydown", keydown);
    window.addEventListener("pageshow", pageshow);
    return () => {
      document.removeEventListener("slbh-media-lab-opening-skip", finish);
      document.removeEventListener("keydown", keydown);
      window.removeEventListener("pageshow", pageshow);
    };
  }, [finish, reveal, showQuestion]);

  // One question on entry, reload, or a restored visit. The layout persists
  // while browsing between guides, so internal navigation stays immediate.
  return <>
    <div className="home-intro media-lab-intro site-surface" role="dialog" aria-label="A question from Studio Lab BH" aria-modal={phase === "intro" ? true : undefined} aria-hidden={phase !== "intro"}>
      <div className="home-intro-copy">
        {mediaLabQuestions.map(item => <p key={item.id} data-media-lab-opening-question={item.id} style={{ display: `var(--media-lab-question-${item.id}, none)` }}>{item.text}</p>)}
      </div>
      <button type="button" className="home-intro-enter" aria-label="Enter Media Lab guides" tabIndex={phase === "intro" ? 0 : -1} onClick={reveal} />
    </div>
    <div ref={content} data-media-lab-content>{children}</div>
  </>;
}
