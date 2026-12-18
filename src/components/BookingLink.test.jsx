import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { profile } from "../constants";
import BookingLink from "./BookingLink";
import { track } from "../analytics";

jest.mock("../analytics", () => ({ track: jest.fn() }));

test("loads Calendly only when requested and removes the frame on close", () => {
  // jsdom does not implement the native dialog methods.
  const prototype = window.HTMLDialogElement.prototype;
  const original = prototype.showModal;
  prototype.showModal = function () { this.setAttribute("open", ""); };
  try {
    const { container } = render(<BookingLink source="desk" />);
    const link = screen.getByRole("link", { name: /book a call/i });
    expect(link).toHaveAttribute("href", profile.calendly);
    expect(container.ownerDocument.querySelector("iframe")).toBeNull();

    fireEvent.click(link);
    const dialog = screen.getByRole("dialog", { name: "Book a call" });
    const url = new URL(dialog.querySelector("iframe").src);
    expect(url.origin + url.pathname).toBe(profile.calendly);
    expect(url.searchParams.get("embed_domain")).toBe(window.location.host);
    expect(screen.getByRole("link", { name: "Open in Calendly" })).toHaveAttribute("href", profile.calendly);

    const origin = "https://calendly.com";
    const source = dialog.querySelector("iframe").contentWindow;
    const data = { event: "calendly.event_scheduled", payload: { invitee: "private" } };
    const message = options => window.dispatchEvent(new MessageEvent("message", { origin, source, data, ...options }));
    message({ origin: "https://example.com" });
    message({ source: window });
    expect(track).toHaveBeenCalledTimes(1);
    message({ data: { event: "calendly.date_and_time_selected" } });
    message();
    message();
    expect(track.mock.calls).toEqual([
      ["booking_open", { booking_source: "desk" }],
      ["booking_time_selected", { booking_source: "desk" }],
      ["booking_completed", { booking_source: "desk" }],
    ]);

    fireEvent(dialog, new Event("close"));
    expect(dialog).not.toBeInTheDocument();
  } finally {
    if (original) prototype.showModal = original;
    else delete prototype.showModal;
  }
});
