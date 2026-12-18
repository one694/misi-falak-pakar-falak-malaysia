/**
 * Central Feedback Submission Endpoint Configuration
 * ----------------------------------------------------
 * Configure this single variable to connect the Misi Falak feedback form
 * to a Google Apps Script Web App URL, Google Forms proxy, or backend API.
 *
 * Example: Set VITE_FEEDBACK_ENDPOINT_URL in your environment variables, or
 * paste the deployed endpoint URL below.
 *
 * Leave empty ('') when no central feedback collection service is connected.
 */
export const FEEDBACK_ENDPOINT_URL: string =
  (import.meta.env.VITE_FEEDBACK_ENDPOINT_URL as string | undefined)?.trim() ?? '';
