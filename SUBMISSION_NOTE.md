# Submission Note

## Hardest Part: Agentic State Design Legibility

The most challenging aspect was making the **retry → cancel transition** legible without creating alarm or confusion.

When task `t_004` goes through: `running → failed → running → cancelled (sufficient_data)`, there are multiple competing narratives:

1. **Failure narrative**: "Something broke, had to retry, then gave up"
2. **Optimization narrative**: "Hit a rate limit, retried, but coordinator realized it had enough data and made an intelligent decision to stop"

The state sequence is identical in both cases until the cancellation reason arrives. The challenge was ensuring the UI communicated the second narrative—a smart optimization, not a cascade of failures.

**My solution:**
- Different visual treatment for `cancelled` with `reason: "sufficient_data"` (amber vs gray)
- Explicit labeling: "Skipped (sufficient data)" not "Cancelled"  
- Message shown prominently: "3 of 4 peers fetched. Coordinator proceeding with available data."
- Forward arrow icon (→) suggesting progress, not blockage

The difficulty wasn't technical—it was semantic. The same state field (`cancelled`) carries very different meanings depending on the `reason`, and making that distinction clear without requiring the user to read fine print took several iterations.

## Event Schema Change Recommendation

**What I'd change:** Add a `display_status` field alongside `status` to separate system state from UI presentation.

**Current problem:**
The `status` field conflates system lifecycle (`running`, `complete`, `failed`, `cancelled`) with presentation concerns. `cancelled` can mean:
- User-initiated stop (negative)
- Timeout/error (negative) 
- Intelligent early termination (positive/neutral)
- Dependency became irrelevant (neutral)

Frontends have to check `reason` to determine how to present the same status, which creates inconsistent UX across different implementations.

**Proposed schema:**
```json
{
  "type": "task_update",
  "task_id": "t_004",
  "status": "cancelled",
  "display_status": "skipped_sufficient_data",
  "reason": "sufficient_data",
  "message": "..."
}
```

**Benefits:**
- Backend expresses semantic intent, not just lifecycle state
- Consistent UX across all frontend implementations
- New display states can be added without breaking existing `status` field contracts
- Frontend doesn't need to implement complex reason-checking logic

**Alternative approach:** Make `status` more granular (`completed`, `failed`, `skipped`, `cancelled_user`, `cancelled_system`) instead of using `status` + `reason` pairs.
