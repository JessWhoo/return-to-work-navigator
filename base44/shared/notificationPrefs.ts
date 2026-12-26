/**
 * Shared reads for the bulk notification jobs (weekly check-in reminder and
 * new-resource announcement).
 *
 * Both jobs used to load every user and then query that user's UserProgress
 * record one at a time, so the number of database round-trips grew with the
 * user list and the job got slower (and more likely to time out) as the app
 * grew. These helpers read each entity once, page by page, and hand the jobs a
 * lookup map instead.
 */

const PAGE_SIZE = 500;
// Hard stop so a cursor that never terminates can't hang a scheduled job.
const MAX_PAGES = 100;

/**
 * Reads every record of an entity, following the cursor to the end.
 * Accepts either the paged shape ({ items, has_more, next_cursor }) or a plain
 * array, so it keeps working if the SDK returns an unpaged list.
 */
export async function loadAllRecords(entity: any): Promise<any[]> {
  const all: any[] = [];
  let cursor: string | undefined;

  for (let page = 0; page < MAX_PAGES; page++) {
    const options: Record<string, unknown> = { limit: PAGE_SIZE };
    if (cursor) options.cursor = cursor;

    const result = await entity.list(options);
    if (Array.isArray(result)) {
      all.push(...result);
      break;
    }

    all.push(...(result?.items || []));
    if (!result?.has_more || !result?.next_cursor) break;
    cursor = result.next_cursor;
  }

  return all;
}

/**
 * Reads every user. The User entity has no paged options object — it takes
 * positional list(sort, limit, skip) and returns a plain array — so this pages
 * with skip instead of a cursor.
 */
export async function loadAllUsers(base44: any): Promise<any[]> {
  const all: any[] = [];

  for (let page = 0; page < MAX_PAGES; page++) {
    const batch = await base44.asServiceRole.entities.User.list('-created_date', PAGE_SIZE, all.length);
    const items = Array.isArray(batch) ? batch : (batch?.items || []);
    all.push(...items);
    if (items.length < PAGE_SIZE) break;
  }

  return all;
}

/**
 * One paged read of UserProgress, keyed by the user it belongs to.
 * The jobs use it to check notification_preferences without a query per user.
 */
export async function loadProgressByUser(base44: any): Promise<Map<string, any>> {
  const records = await loadAllRecords(base44.asServiceRole.entities.UserProgress);
  const byUser = new Map<string, any>();

  for (const record of records) {
    const userId = record?.created_by_id;
    // First record wins, matching the previous "filter()[0]" behaviour.
    if (userId && !byUser.has(userId)) byUser.set(userId, record);
  }

  return byUser;
}