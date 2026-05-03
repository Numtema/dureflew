/**
 * DurableFlew API Client
 */

export async function fetchConsoleContract() {
  return {
    status: "healthy",
    version: "3.5.0-design-draft",
  }
}

export async function fetchHealth() {
  return {
    healthy: true,
    timestamp: new Date().toISOString()
  }
}
