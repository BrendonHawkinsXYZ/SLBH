import { HOME_OPENING_FAILSAFE_MS } from "./homeOpening";
import { mediaLabQuestionIds, mediaLabQuestions } from "./mediaLabQuestions";

const routes = {
  "/media-lab": mediaLabQuestions.map(question => question.id),
  ...Object.fromEntries(Object.entries(mediaLabQuestionIds).map(([group, ids]) => [`/media-lab/${group}`, ids])),
};

// Match the homepage's pre-paint arrival treatment without changing its pool.
export const mediaLabOpeningInit = `(() => {
  const routes = ${JSON.stringify(routes)};
  const questions = routes[window.location.pathname];
  if (!questions) return;
  const root = document.documentElement;
  const question = questions[Math.floor(Math.random() * questions.length)];
  root.dataset.mediaLabQuestion = String(question);
  root.style.setProperty("--media-lab-question-" + question, "block");
  root.dataset.mediaLabOpening = "intro";
  root.dataset.mediaLabOpeningTimer = String(window.setTimeout(() => {
    if (root.dataset.mediaLabOpening && root.dataset.mediaLabOpening !== "ready") {
      root.dataset.mediaLabOpening = "ready";
      document.querySelector("[data-media-lab-content]")?.removeAttribute("inert");
      document.dispatchEvent(new Event("slbh-media-lab-opening-skip"));
    }
  }, ${HOME_OPENING_FAILSAFE_MS}));
})();`;
