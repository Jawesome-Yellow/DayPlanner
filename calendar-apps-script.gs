// Day Planner – Google Calendar feed (Google Apps Script).
// Paste into a new project at script.google.com, fill in CAL_ID and KEY, then
// Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
// The planner calls  <web app URL>?key=KEY  and gets the next 3 weeks of events as JSON.

const CAL_ID = 'PASTE_CALENDAR_ID_HERE';   // Google Calendar > Settings > the kid's calendar > Calendar ID
const FAMILY_ID = '';                      // optional: the family calendar's ID (its events get a blue background)
const KEY = 'PASTE_SECRET_KEY_HERE';       // any long random text; the planner link must include it
const DAYS = 21;

function doGet(e) {
  if (!e || !e.parameter || e.parameter.key !== KEY) return out({ error: 'bad key' });
  const cal = CalendarApp.getCalendarById(CAL_ID);
  if (!cal) return out({ error: 'calendar not found' });
  const fam = FAMILY_ID ? CalendarApp.getCalendarById(FAMILY_ID) : null;
  if (FAMILY_ID && !fam) return out({ error: 'family calendar not found' });
  const tz = Session.getScriptTimeZone();
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const end = new Date(start.getTime() + DAYS * 864e5);
  const seen = {};
  const conv = (x, isFam) => {
    const allDay = x.isAllDayEvent();
    return {
      id: x.getId() + '@' + x.getStartTime().getTime(),
      t: x.getTitle() || '',
      s: x.getStartTime().toISOString(),
      e: x.getEndTime().toISOString(),
      a: allDay,
      day: Utilities.formatDate(allDay ? x.getAllDayStartDate() : x.getStartTime(), tz, 'yyyy-MM-dd'),
      l: x.getLocation() || '',
      d: (x.getDescription() || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300),
      f: isFam
    };
  };
  const events = [];
  cal.getEvents(start, end).forEach(x => { const o = conv(x, false); seen[o.id] = 1; events.push(o); });
  // an event on both calendars shows once, as Kacen's
  if (fam) fam.getEvents(start, end).forEach(x => { const o = conv(x, true); if (!seen[o.id]) events.push(o); });
  return out({ events: events, at: new Date().toISOString() });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Run this once from the editor (select "test" and press Run) to grant calendar access and check the output.
function test() {
  Logger.log(doGet({ parameter: { key: KEY } }).getContent().slice(0, 1000));
}
