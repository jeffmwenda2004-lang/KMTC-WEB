document.addEventListener('DOMContentLoaded', function() {
  // Form validation events
  const form = document.querySelector('form');
  const submitBtn = form ? form.querySelector('button[type="submit"]') : null;
  
  // KCSE grade validation
  const kcseGrade = document.getElementById('kcse-grade');
  if (kcseGrade) {
    kcseGrade.addEventListener('input', function() {
      const value = this.value.toUpperCase().trim();
      this.value = value.replace(/[^A-D\s-]/g, '');
      if (value && !/^[A-D]\s*(\(plain\))?$/i.test(value)) {
        this.style.borderColor = '#ef4444';
      } else {
        this.style.borderColor = 'var(--primary)';
      }
    });
  }

  // Academic grade validation (A-F)
  ['math-grade', 'english-grade'].forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('input', function() {
        this.value = this.value.toUpperCase().replace(/[^A-F+ -]/g, '');
        if (this.value && !/^[A-F][+-]?$/i.test(this.value)) {
          this.style.borderColor = '#ef4444';
        } else {
          this.style.borderColor = 'var(--primary)';
        }
      });
    }
  });

  // Age calculation from DOB
  const dobInput = document.getElementById('dob');
  if (dobInput) {
    dobInput.addEventListener('change', function() {
      const dob = new Date(this.value);
      const age = new Date().getFullYear() - dob.getFullYear();
      if (age < 16 || age > 40) {
        this.style.borderColor = '#f59e0b';
        alert('Age should be between 16-40 for KMTC programs');
      }
    });
  }

  // Emergency phone formatting
  const emergencyPhone = document.getElementById('emergency-phone');
  if (emergencyPhone) {
    emergencyPhone.addEventListener('input', function() {
      let value = this.value.replace(/[^0-9+]/g, '');
      if (value.startsWith('0')) value = '+254' + value.slice(1);
      this.value = value.slice(0, 13);
    });
  }

  // Course-specific requirements display
  const courseSelect = document.getElementById('course');
  const requirementsDiv = document.createElement('div');
  requirementsDiv.id = 'course-requirements';
  requirementsDiv.style.cssText = 'margin:1rem 0; padding:1.5rem; background:rgba(37,99,235,0.08); border-left:4px solid var(--primary); border-radius:8px; font-size:0.95rem;';
  if (courseSelect && form) {
    courseSelect.parentNode.parentNode.insertBefore(requirementsDiv, courseSelect.parentNode.nextSibling);
  }

  const courseReqs = {
    'medical-lab': 'Requirements: KCSE C plain, C in Math/Bio/Chem, Computer studies preferred',
    'nursing': 'Requirements: KCSE C plain, C in Bio/Eng/Math/Chem',
    'pharmacy': 'Requirements: KCSE B plain, B in Math/Bio/Chem/Phy',
    'radiography': 'Requirements: KCSE C plain, C in Math/Bio/Chem/Phy/Kiswahili',
    'clinical-medicine': 'Requirements: KCSE C plain, C in Bio/Chem/Eng/Math',
    'public-health': 'Requirements: KCSE C plain, C in Bio/Math/Chem'
  };

  if (courseSelect) {
    courseSelect.addEventListener('change', function() {
      const req = courseReqs[this.value];
      requirementsDiv.textContent = req ? `📋 ${req}` : '';
      requirementsDiv.style.display = req ? 'block' : 'none';
    });
  }

// Complete form validation before submit with onclick
  if (submitBtn) {
    submitBtn.onclick = function(e) {
      let isValid = true;
      const required = form.querySelectorAll('[required]');
      required.forEach(field => {
        if (!field.value.trim()) {
          field.style.borderColor = '#ef4444';
          field.scrollIntoView({ behavior: 'smooth' });
          isValid = false;
        }
      });
      if (!isValid) {
        e.preventDefault();
        alert('Please fill highlighted required fields');
        return false;
      }
      // Success animation
      this.innerHTML = 'Processing... ⏳';
      this.style.background = 'var(--accent)';
      this.disabled = true;
      setTimeout(() => {
        alert('🎉 Application submitted! Check email for confirmation.');
        form.reset();
        this.innerHTML = 'Submit Application';
        this.style.background = '';
        this.disabled = false;
      }, 2000);
      e.preventDefault();
      return false;
    };
  }


  // Character counter for additional info
  const messageTextarea = document.getElementById('message');
  if (messageTextarea) {
    const counter = document.createElement('div');
    counter.id = 'char-counter';
    counter.style.cssText = 'text-align:right; font-size:0.9rem; color:var(--text-light); margin-top:-1rem;';
    messageTextarea.parentNode.appendChild(counter);
    messageTextarea.addEventListener('input', function() {
      const count = this.value.length;
      counter.textContent = `${count}/500`;
      counter.style.color = count > 450 ? '#ef4444' : 'var(--text-light)';
    });
  }
});

