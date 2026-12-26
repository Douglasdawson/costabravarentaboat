import { BUSINESS_EMAIL, BUSINESS_PHONE } from "./businessProfile";

/**
 * Public documentation of the MCP connector (/ai-connector), required by the Claude directory.
 * Single source for the React page and the SSR body. English only, like /ai-citations.
 */
export const AI_CONNECTOR_PATH = "/ai-connector";
export const AI_CONNECTOR_URL = "https://www.costabravarentaboat.com/api/mcp/public";
export const AI_CONNECTOR_TITLE = "AI connector: boats, prices and availability in your assistant";
export const AI_CONNECTOR_INTRO =
  "Use Claude or another AI assistant to look up our boats in Blanes, on Spain's Costa Brava. The connector is free, read-only and needs no account.";

export interface ConnectorDocSection {
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  code?: string;
}

export const AI_CONNECTOR_SECTIONS: readonly ConnectorDocSection[] = [
  {
    title: "What it does",
    items: [
      "Finds a boat by group size, budget or licence requirement.",
      "Shows free departure times for a boat on a date, and how long you can keep it.",
      "Gives prices by date and rental length.",
      "Describes sea routes from Blanes, with distances and estimated times.",
      "Answers questions about the licence, deposit, fuel, cancellation and bad weather, in 8 languages.",
      "Creates a link to our booking request form with the boat, date, time and duration filled in.",
    ],
  },
  {
    title: "What it does not do",
    paragraphs: [
      "It does not book, hold or charge anything, and it cannot see or change existing bookings. You send the request yourself on our website and our team confirms it, normally within 24 hours.",
    ],
  },
  {
    title: "How to connect it",
    paragraphs: [
      "In Claude, open the connector settings, add a custom connector and paste this address. No sign-in is needed. Any other assistant that supports remote MCP servers over HTTP can use the same address.",
    ],
    code: AI_CONNECTOR_URL,
  },
  {
    title: "Questions to try",
    items: [
      "We are 6 people and want a boat from Blanes on a Saturday in July. What is free, and what would 4 hours cost?",
      "I don't have a boating licence. Can I still go out on a boat on the Costa Brava?",
      "Which sea routes can I do from Blanes, and how long does it take to reach Tossa de Mar?",
      "Give me the link to request the Pacific Craft 625 for 4 hours at 10:00 on that day.",
    ],
  },
  {
    title: "The tools",
    items: [
      "search_boats: boats by size, price or licence.",
      "check_availability: free departure times of one boat on one date.",
      "get_pricing_calendar: price per day for a rental length.",
      "list_routes: sea routes from the port of Blanes.",
      "get_faq: frequent questions and answers.",
      "search_knowledge: search in our guides, articles and boats.",
      "get_business_info: contact details, address, hours, season and rating.",
      "get_booking_link: link to the booking request form, already filled in.",
      "get_glossary: nautical terms, in Spanish.",
    ],
  },
  {
    title: "If something does not work",
    items: [
      "No departures shown: we rent from April to October, and availability can be checked up to one year ahead.",
      "Unknown boat: ask the assistant to search the boats again, because the fleet can change.",
      "Availability could not be checked: it does not mean the boat is free or taken. Try again in a moment or write to us.",
      "Too many requests: wait one minute and try again.",
    ],
  },
  {
    title: "Privacy",
    paragraphs: [
      "The connector never asks for your name, email or phone number, does not receive your conversation, and we do not store the queries. Section 11 of our privacy policy has the details.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      `For questions, problems or security reports, write to ${BUSINESS_EMAIL} or call ${BUSINESS_PHONE}. The connector is run by DAMAR COSTA BRAVA S.L., the company behind Costa Brava Rent a Boat.`,
    ],
  },
];
