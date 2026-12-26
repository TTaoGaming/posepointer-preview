// What the numbers were checked on, in one place, so every screen and report says the same. Change a line here only with a
// measured result behind it. No plus or minus is written for a joint until camera and goniometer readings of the same hand exist.
export const HOW=[
  'Straight fingers: checked on one recorded pair of flat hands. All 24 finger joints read within 10° of flat. A small bend pointing straight at the camera can be missed.',
  'Bent fingers: two camera methods are compared and both are kept. How far they differ is not an error figure. In a fist that faces the camera the fingers point at it and cover each other, so bent readings are the least sure. Camera readings tend to run low at the knuckle and high at the middle joint (118 hands photographed and measured by goniometer, data of Gu 2026, doi.org/10.1177/00368504261460247).',
  'Plus or minus against a goniometer: needs clinic readings: 20 for a joint, over five days, teach this device its own.',
  'Daily tasks use about 19 to 71° at the finger knuckle, 23 to 87° at the middle joint and 10 to 64° at the end joint: 20 tasks, ten people (Bain 2015, doi.org/10.1177/1753193414533754).'];
/** What daily tasks use, in degrees: the range needed for 90% of 20 everyday activities, ten volunteers, electric goniometer.
 * Bain 2015, J Hand Surg Eur, https://doi.org/10.1177/1753193414533754. It gives fingers as a whole and no thumb. */
export const DAILY={mcp:[19,71],pip:[23,87],dip:[10,64]};
