export const intakeSteps = [
  {key:'name', question:'What name should Zach put on your request?', placeholder:'Your name', type:'text', autocomplete:'name', max:100},
  {key:'phone', question:'What’s the best phone number to reach you?', placeholder:'Phone number', type:'tel', autocomplete:'tel', max:30},
  {key:'email', question:'What is the best email for project follow-up? Use an address where the customer or their representative can receive replies. Email is optional; leave it blank and tap Next to skip.', placeholder:'Best follow-up email (optional)', type:'email', autocomplete:'email', max:254, optional:true},
  {key:'location', question:'Where is the project? An address or city is enough to get started.', placeholder:'Project address or city', type:'text', autocomplete:'street-address', max:200},
  {key:'details', question:'What would you like done? One sentence is enough to start. If you are asking for someone else, include who Zach should contact.', placeholder:'Tell us what needs fixing', type:'text', autocomplete:'off', max:1000}
];

export function validateIntake(key, value) {
  const text = String(value || '').trim();
  if (key === 'name' && text.length < 2) return 'Please enter the name we should use.';
  if (key === 'phone' && !/^\+?[\d\s().-]+$/.test(text)) return 'Please enter a phone number, including the area code.';
  if (key === 'phone' && (text.replace(/\D/g,'').length < 10 || text.replace(/\D/g,'').length > 15)) return 'Please include the area code so Zach can reach you.';
  if (key === 'email' && text && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return 'Please enter a valid email address, or leave it blank to skip.';
  if (key === 'location' && text.length < 2) return 'Please enter the project address or city.';
  if (key === 'details' && text.length < 5) return 'Tell us briefly what you would like done.';
  return '';
}

// Show the visitor the same project context sent through the existing form.
export function projectDescription(draft) {
  const details = String(draft.details || '').trim();
  const notes = String(draft.notes || '').trim();
  if (!notes || notes === details) return details.slice(0, 6000);
  return [details, 'Earlier service questions:', notes].filter(Boolean).join('\n\n').slice(0, 6000);
}

