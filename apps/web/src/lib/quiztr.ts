/** Target of the developer credit link (see lib/developer-credit.ts). */
export function getQuiztrUrl(locale: string) {
  return locale === "fr" ? "https://quiztr.com/fr" : "https://quiztr.com";
}
