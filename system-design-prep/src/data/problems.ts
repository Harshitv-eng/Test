export interface Problem {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  description: string;
  requirements: string[];
}

export const problems: Problem[] = [
  {
    id: "url-shortener",
    title: "Design a URL Shortener",
    difficulty: "Easy",
    category: "System Design",
    description: "Design a highly available and scalable URL shortening service like TinyURL. The service should generate a shorter alias for a long URL and redirect to the original URL when the alias is accessed.",
    requirements: [
      "Given a long URL, the system should generate a unique, short alias.",
      "When users access a short link, they should be redirected to the original link.",
      "Links should expire after a standard default timespan.",
      "The system should be highly available.",
      "URL redirection should happen in real-time with minimal latency.",
      "Shortened links should not be predictable."
    ]
  },
  {
    id: "chat-system",
    title: "Design a Chat System",
    difficulty: "Medium",
    category: "System Design",
    description: "Design a chat application like WhatsApp or Facebook Messenger. The system should support 1-on-1 chatting, group chats, and indicate user online presence.",
    requirements: [
      "Support 1-on-1 messages with low latency.",
      "Support group chats (max 100 people).",
      "Store chat history persistently.",
      "Show online/offline status of users.",
      "Support multiple devices per user.",
      "Push notifications for new messages."
    ]
  },
  {
    id: "parking-lot",
    title: "Design a Parking Lot",
    difficulty: "Easy",
    category: "Object-Oriented Design",
    description: "Design an Object-Oriented system for a parking lot. It should support different types of vehicles (motorcycles, cars, buses) and different parking spot sizes.",
    requirements: [
      "The parking lot has multiple levels, each level has multiple spots.",
      "The parking lot can park motorcycles, cars, and buses.",
      "The parking lot has motorcycle spots, compact spots, and large spots.",
      "A motorcycle can park in any spot.",
      "A car can park in a single compact or large spot.",
      "A bus can park in five large spots that are consecutive and in the same row.",
      "The system should be able to track available spots and assign spots to incoming vehicles."
    ]
  },
  {
    id: "ticketmaster",
    title: "Design Ticketmaster",
    difficulty: "Hard",
    category: "System Design",
    description: "Design an online ticketing system that sells movie tickets, sports event tickets, and concert tickets like Ticketmaster or BookMyShow.",
    requirements: [
      "The system should list cities and events in those cities.",
      "Users should be able to search for events by name, location, or date.",
      "Users should be able to view seating arrangements and select multiple seats.",
      "The system must handle high concurrency when a popular event opens for booking (prevent double booking of the same seat).",
      "Once seats are selected, they should be reserved for a short period (e.g., 5 minutes) to complete payment.",
      "If payment fails or times out, the seats should become available again."
    ]
  },
  {
    id: "rate-limiter",
    title: "Design an API Rate Limiter",
    difficulty: "Medium",
    category: "System Design",
    description: "Design an API rate limiter that restricts the number of requests a user or service can make within a given time frame.",
    requirements: [
      "Accurately limit excessive requests (e.g., 100 requests per minute per IP address).",
      "Low latency, as the rate limiter is typically on the critical path.",
      "Use as little memory as possible.",
      "Distributed rate limiting: The rate limiter can be shared across multiple servers.",
      "Show clear exceptions/errors to the user when they are throttled.",
      "High fault tolerance. If there are any issues with the rate limiter, it should not affect the entire system."
    ]
  }
];
