/* ==========================================================================
   CodeMaster Academy — validation.js
   Client-side validation for Admission Form & Contact Form
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  /* ---------------------------------------------------------------------
     VALIDATION HELPERS
  --------------------------------------------------------------------- */
  const NAME_REGEX = /^[A-Za-z\s.'-]{2,60}$/;
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PHONE_REGEX = /^[6-9]\d{9}$/; // Indian 10-digit mobile numbers starting 6-9

  function setFieldState(field, errorEl, isValid, message) {
    if (!field) return;
    if (isValid) {
      field.classList.remove('is-invalid');
      field.classList.add('is-valid-custom');
      if (errorEl) errorEl.style.display = 'none';
    } else {
      field.classList.add('is-invalid');
      field.classList.remove('is-valid-custom');
      if (errorEl) {
        if (message) errorEl.textContent = message;
        errorEl.style.display = 'block';
      }
    }
  }

  function getErrorEl(field) {
    return field.parentElement.querySelector('.invalid-feedback-custom');
  }

  function validateName(field) {
    const value = field.value.trim();
    const valid = NAME_REGEX.test(value);
    setFieldState(field, getErrorEl(field), valid, 'Please enter a valid name (letters only, min 2 characters).');
    return valid;
  }

  function validateEmail(field) {
    const value = field.value.trim();
    const valid = EMAIL_REGEX.test(value);
    setFieldState(field, getErrorEl(field), valid, 'Please enter a valid email address.');
    return valid;
  }

  function validatePhone(field) {
    const value = field.value.trim();
    const valid = PHONE_REGEX.test(value);
    setFieldState(field, getErrorEl(field), valid, 'Enter a valid 10-digit mobile number.');
    return valid;
  }

  function validateSelect(field) {
    const valid = field.value !== '' && field.value !== null;
    setFieldState(field, getErrorEl(field), valid, 'Please make a selection.');
    return valid;
  }

  function validateRequiredText(field, minLen) {
    minLen = minLen || 2;
    const value = field.value.trim();
    const valid = value.length >= minLen;
    setFieldState(field, getErrorEl(field), valid, 'This field is required (min ' + minLen + ' characters).');
    return valid;
  }

  function validateMessage(field) {
    const value = field.value.trim();
    const valid = value.length >= 10;
    setFieldState(field, getErrorEl(field), valid, 'Message must be at least 10 characters long.');
    return valid;
  }

  /* ---------------------------------------------------------------------
     ADMISSION FORM
  --------------------------------------------------------------------- */
  const admissionForm = document.getElementById('admissionForm');
  if (admissionForm) {
    const nameField = admissionForm.querySelector('#studentName');
    const emailField = admissionForm.querySelector('#studentEmail');
    const phoneField = admissionForm.querySelector('#studentPhone');
    const courseField = admissionForm.querySelector('#studentCourse');
    const cityField = admissionForm.querySelector('#studentCity');
    const messageField = admissionForm.querySelector('#studentMessage');
    const successBox = admissionForm.querySelector('.form-success-box');

    // Live validation
    [nameField].forEach(f => f && f.addEventListener('input', () => validateName(f)));
    [emailField].forEach(f => f && f.addEventListener('input', () => validateEmail(f)));
    [phoneField].forEach(f => f && f.addEventListener('input', () => validatePhone(f)));
    [courseField].forEach(f => f && f.addEventListener('change', () => validateSelect(f)));
    [cityField].forEach(f => f && f.addEventListener('input', () => validateRequiredText(f)));
    [messageField].forEach(f => f && f.addEventListener('input', () => validateMessage(f)));

    admissionForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const validations = [
        validateName(nameField),
        validateEmail(emailField),
        validatePhone(phoneField),
        validateSelect(courseField),
        validateRequiredText(cityField),
        messageField && messageField.value.trim() ? validateMessage(messageField) : true
      ];

      const allValid = validations.every(Boolean);

      if (allValid) {
        successBox.textContent = 'Application submitted successfully! Our admission counselor will contact you within 24 hours.';
        successBox.classList.add('show');
        admissionForm.reset();
        admissionForm.querySelectorAll('.is-valid-custom').forEach(el => el.classList.remove('is-valid-custom'));
        successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => successBox.classList.remove('show'), 6000);
      } else {
        const firstInvalid = admissionForm.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
      }
    });
  }

  /* ---------------------------------------------------------------------
     CONTACT FORM
  --------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const cNameField = contactForm.querySelector('#contactName');
    const cEmailField = contactForm.querySelector('#contactEmail');
    const cPhoneField = contactForm.querySelector('#contactPhone');
    const cSubjectField = contactForm.querySelector('#contactSubject');
    const cMessageField = contactForm.querySelector('#contactMessage');
    const cSuccessBox = contactForm.querySelector('.form-success-box');

    [cNameField].forEach(f => f && f.addEventListener('input', () => validateName(f)));
    [cEmailField].forEach(f => f && f.addEventListener('input', () => validateEmail(f)));
    [cPhoneField].forEach(f => f && f.addEventListener('input', () => validatePhone(f)));
    [cSubjectField].forEach(f => f && f.addEventListener('input', () => validateRequiredText(f, 3)));
    [cMessageField].forEach(f => f && f.addEventListener('input', () => validateMessage(f)));

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const validations = [
        validateName(cNameField),
        validateEmail(cEmailField),
        validatePhone(cPhoneField),
        validateRequiredText(cSubjectField, 3),
        validateMessage(cMessageField)
      ];

      const allValid = validations.every(Boolean);

      if (allValid) {
        cSuccessBox.textContent = 'Your message has been sent successfully! We will get back to you shortly.';
        cSuccessBox.classList.add('show');
        contactForm.reset();
        contactForm.querySelectorAll('.is-valid-custom').forEach(el => el.classList.remove('is-valid-custom'));
        cSuccessBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => cSuccessBox.classList.remove('show'), 6000);
      } else {
        const firstInvalid = contactForm.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
      }
    });
  }
});
