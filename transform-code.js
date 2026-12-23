// Run Once for All Items
const titleCase = s => s.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
const courseMap = { 'ml': 'Machine Learning', 'machine learning': 'Machine Learning', 'python': 'Python', 'data science': 'Data Science' };

return $input.all().map(item => {
  const r = item.json;
  const clean = v => (v ?? '').toString().trim();

  // Email: trim + lowercase, then check / fix
  let email = clean(r.Email).toLowerCase();
  let emailStatus;
  if (/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(email)) {
    emailStatus = 'valid';
  } else if (/^[^@\s]+@(gmail|yahoo)$/.test(email)) {
    email = email + '.com';
    emailStatus = 'auto-fixed';
  } else {
    emailStatus = 'needs verification';
  }

  const course = clean(r.Course).toLowerCase();
  const fee = clean(r.Fee_Paid).toLowerCase();

  return {
    json: {
      Student_ID: clean(r.Student_ID),
      Name: titleCase(clean(r.Name)),
      Email: email,
      Email_Status: emailStatus,
      Phone: clean(r.Phone),
      Course: courseMap[course] || titleCase(course),
      Fee_Paid: fee === 'yes' ? 'Paid' : 'Not Paid',
      City: titleCase(clean(r.City)),
      Enrolled_Date: clean(r.Enrolled_Date),
    }
  };
});
