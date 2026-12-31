const topic = document.getElementById('topic');
const link = document.getElementById('email-link');
const examples = {
  'Repeat purchases': 'How often do shoppers place a second order within 90 days?',
  'Sales trends': 'Did order volume or average order value drive the change in sales?',
  'Product combinations': 'Which products are often bought together and might be worth testing as a bundle?',
};
function updateInquiry() {
  const subject = 'Analytics pilot inquiry — ' + topic.value;
  const question = examples[topic.value] || '';
  const body = [
    'Hi Harry,', '',
    'I’m interested in the free diagnostic for my store.',
    'Store website (optional): ',
    'My question: ' + question, '',
    'Please let me know if this fits the pilot.'
  ].join('\r\n');
  link.href = 'mailto:lihanyuan1998@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}
topic.addEventListener('change', updateInquiry);
updateInquiry();
