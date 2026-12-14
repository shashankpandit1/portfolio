---
title: "Building Resilient Microservices: Patterns and Pitfalls"
date: "2026-06-20"
excerpt: "A deep dive into fallback patterns, circuit breakers, rate limiting, and building highly available architectures in production."
tags: ["Architecture", "System Design", "Microservices"]
author: "Shashank Pandit"
readTime: "8 min read"
published: true
---

Designing a system to fail gracefully is one of the hallmarks of a senior engineer. When working with microservices, failure is not a matter of 'if', but 'when'. In this post, we discuss the essential patterns to build resilient systems.

## The Circuit Breaker Pattern

The Circuit Breaker pattern prevents an application from repeatedly trying to execute an operation that's likely to fail.

Imagine service A depends on service B. Service B is currently down. Instead of flooding service B with requests (which would prolong its recovery), the circuit breaker trips open, instantly returning a fallback response.

### Implementation Concept

Here is a simplified circuit breaker state transition diagram:

```
[Closed] --(Failure rate exceeded)--> [Open]
   ^                                     |
   |                                 (Cooldown duration elapsed)
   |                                     v
   +-----(Request succeeds)--------- [Half-Open]
```

## Outbox Pattern for Distributed Transactions

When updating a database and publishing an event (e.g. to Kafka or RabbitMQ), you cannot guarantee atomic updates across both without a transactional outbox.

1. **Write to Outbox Table:** Save your domain entity change and the event message in the same local database transaction.
2. **Poll Outbox:** A background relay process polls the outbox table and publishes events to the broker.
3. **De-duplicate:** Set unique event IDs to guarantee at least-once delivery and idempotency.

These architectural patterns keep services stable under load.
