import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { profile } from "../constants";
import BookingLink from "./BookingLink";

test("loads Calendly only when requested and removes the frame on close", () => {
  // jsdom does not implement the native dialog methods.
  const prototype = window.HTMLDialogElement.prototype;
  const original = prototype.showModal;
  prototype.showModal = function () { this.setAttribute("open", ""); };
  try {
    const { container } = render(<BookingLink />);
    const link = screen.getByRole("link", { name: /book a call/i });
    expect(link).toHaveAttribute("href", profile.calendly);
    expect(container.ownerDocument.querySelector("iframe")).toBeNull();

    fireEvent.click(link);
    const dialog = screen.getByRole("dialog", { name: "Book a call" });
    const url = new URL(dialog.querySelector("iframe").src);
    expect(url.origin + url.pathname).toBe(profile.calendly);
    expect(url.searchParams.get("embed_domain")).toBe(window.location.host);
    expect(screen.getByRole("link", { name: "Open in Calendly" })).toHaveAttribute("href", profile.calendly);

    fireEvent(dialog, new Event("close"));
    expect(dialog).not.toBeInTheDocument();
  } finally {
    if (original) prototype.showModal = original;
    else delete prototype.showModal;
  }
});
