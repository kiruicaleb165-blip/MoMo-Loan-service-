document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loanForm');
  if (!form) return;
  const status = document.getElementById('status');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (status) { status.textContent = 'Sending...'; status.style.color = '#333'; }

    const get = (id) => {
      const el = document.getElementById(id);
      return el ? el.value : '';
    };

    const data = {
      name: get('firstName') + ' ' + get('lastName'),
      phone: get('phone'),
      message:
        'New KIP Loans Application\n' +
        'Loan Type: ' + get('loanType') + '\n' +
        'Amount: XAF ' + get('loanAmount') + '\n' +
        'Term: ' + get('loanTerm') + '\n' +
        'Purpose: ' + get('purpose') + '\n' +
        'Employment: ' + get('employment') + '\n' +
        'Income: XAF ' + get('income')
    };

    try {
      const res = await fetch('/send', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
      });
      if (res.ok) {
        if (status) { status.textContent = 'Application received! We will contact you.'; status.style.color = 'green'; }
        form.reset();
      } else {
        if (status) { status.textContent = 'Error sending. Try again.'; status.style.color = 'red'; }
      }
    } catch (err) {
      if (status) { status.textContent = 'Error: Check connection.'; status.style.color = 'red'; }
    }
  });
});
