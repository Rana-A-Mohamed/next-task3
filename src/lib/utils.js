export function buildInstructorsFromCourses(courses) {
  const arr = Array.isArray(courses) ? courses : [];
  const nameToSlug = new Map();
  const takenSlugs = new Set();

  function nextSlug(name) {
    const base =
      name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "instructor";
    let slug = base;
    let n = 2;
    while (takenSlugs.has(slug)) {
      slug = `${base}-${n++}`;
    }
    takenSlugs.add(slug);
    return slug;
  }

  for (const c of arr) {
    const name = c.instructor?.trim();
    if (!name || nameToSlug.has(name)) continue;
    nameToSlug.set(name, nextSlug(name));
  }

  const groups = new Map();
  for (const c of arr) {
    const name = c.instructor?.trim();
    if (!name) continue;
    const slug = nameToSlug.get(name);
    if (!groups.has(slug)) {
      groups.set(slug, { slug, name, courses: [], image: c.image });
    }
    groups.get(slug).courses.push(c);
  }
  return Array.from(groups.values());
}
