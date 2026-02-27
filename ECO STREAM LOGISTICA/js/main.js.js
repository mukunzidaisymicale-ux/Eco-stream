document.addEventListener('DOMContentLoaded',function(){
  // Mobile nav toggle (progressive enhancement)
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  if(toggle && nav){
    toggle.addEventListener('click',function(){
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open');
    });
    // close nav when a link is clicked (mobile)
    nav.addEventListener('click', function(e){
      if(e.target.tagName === 'A'){
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded','false');
      }
    });
  }

  // Simple form handling (mock submit)
  var form = document.getElementById('quote-form');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var status = document.getElementById('form-status');
      status.textContent = 'Sending request...';
      // Basic validation
      var name = form.querySelector('#name');
      var email = form.querySelector('#email');
      var details = form.querySelector('#details');
      if(!name.value.trim() || !email.value.trim() || !details.value.trim()){
        status.textContent = 'Please complete required fields.';
        status.style.color = 'crimson';
        return;
      }

      // Simulate async send
      setTimeout(function(){
        status.style.color = '';
        status.textContent = 'Thanks — we received your request and will reply within one business day.';
        form.reset();
      },900);
    });
  }
});
