import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import AnalyticsSettings from "./AnalyticsSettings";
import { track } from "../analytics";
import { profile } from "../constants";

test("does not prompt or load a tag on a development site", () => {
  render(<AnalyticsSettings />);
  expect(screen.queryByText("Analytics cookies")).toBeNull();
  expect(document.querySelector("script[src*='googletagmanager']")).toBeNull();
});

test("starts only after opt-in, sends curated events and respects withdrawal", () => {
  const id = "G-TESTGA4000";
  window.history.replaceState({}, "", "/?email=private&utm_source=linkedin#private");
  const ui = <>
    <AnalyticsSettings id={id} />
    <a href={profile.resume} onClick={e => e.preventDefault()}>Résumé</a>
    <a href="mailto:private@example.com" onClick={e => e.preventDefault()}>Email</a>
  </>;
  const first = render(ui);
  fireEvent.click(screen.getByText("Decline"));
  first.unmount();
  render(ui);
  expect(screen.queryByText("Analytics cookies")).toBeNull();
  track("booking_open");
  expect(window.dataLayer).toBeUndefined();
  expect(document.querySelector("script[src*='googletagmanager']")).toBeNull();

  fireEvent.click(screen.getByText("Analytics settings"));
  fireEvent.click(screen.getByText("Allow analytics"));
  expect(document.querySelector("script[src*='googletagmanager']")).toHaveAttribute(
    "src", "https://www.googletagmanager.com/gtag/js?id=" + id
  );
  const events = () => window.dataLayer.map(item => Array.from(item));
  expect(events()[0]).toEqual(["consent", "default", expect.objectContaining({
    analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  })]);
  fireEvent.click(screen.getByText("Résumé"));
  fireEvent.click(screen.getByText("Email"));
  expect(events().slice(-2).map(item => item[1])).toEqual(["resume_click", "email_click"]);
  expect(JSON.stringify(events())).toContain("utm_source=linkedin");
  expect(JSON.stringify(events())).not.toContain("private");
  document.cookie = "_ga=example; Path=/";
  fireEvent.click(screen.getByText("Analytics settings"));
  fireEvent.click(screen.getByText("Decline"));
  expect(window["ga-disable-" + id]).toBe(true);
  expect(document.cookie).not.toContain("_ga=");
  const count = events().length;
  fireEvent.click(screen.getByText("Email"));
  track("booking_completed");
  expect(events()).toHaveLength(count);
  fireEvent.click(screen.getByText("Analytics settings"));
  fireEvent.click(screen.getByText("Allow analytics"));
  expect(events().filter(item => item[0] === "config")).toHaveLength(1);
  expect(document.querySelectorAll("script[src*='googletagmanager']")).toHaveLength(1);
});
