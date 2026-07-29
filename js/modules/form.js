/**
 * form.js — Contact Form 검증 및 제출 제어 모듈
 */
import { EMAIL_REGEX } from '../config/constants.js';

const contactForm = document.querySelector('#contactForm');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');

const nameError = document.querySelector('#nameError');
const emailError = document.querySelector('#emailError');
const messageError = document.querySelector('#messageError');
const successMessage = document.querySelector('#successMessage');

/** 에러 상태 표시 헬퍼 */
const showError = (inputElement, errorElement, message) => {
  if (inputElement) inputElement.classList.add('invalid');
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.classList.add('show');
  }
};

/** 에러 상태 초기화 헬퍼 */
const resetFormErrors = () => {
  const inputs = [nameInput, emailInput, messageInput];
  const errors = [nameError, emailError, messageError];

  inputs.forEach((input) => input && input.classList.remove('invalid'));
  errors.forEach((error) => {
    if (error) {
      error.textContent = '';
      error.classList.remove('show');
    }
  });

  if (successMessage) {
    successMessage.classList.remove('show');
  }
};

const MAX_LENGTHS = {
  name: 50,
  email: 100,
  message: 1000,
};

/** 실시간 글자 수 카운터 업데이트 */
const updateCharCounters = () => {
  const fields = [
    { input: nameInput, counter: document.querySelector('#nameCounter'), max: MAX_LENGTHS.name },
    { input: emailInput, counter: document.querySelector('#emailCounter'), max: MAX_LENGTHS.email },
    { input: messageInput, counter: document.querySelector('#messageCounter'), max: MAX_LENGTHS.message },
  ];

  fields.forEach(({ input, counter, max }) => {
    if (!input || !counter) return;
    const currentLen = input.value.length;
    counter.textContent = `${currentLen} / ${max}`;
    if (currentLen >= max) {
      counter.classList.add('limit');
    } else {
      counter.classList.remove('limit');
    }
  });
};

/** 실시간 에러 제거 & 글자 수 업데이트 UX */
const initFormInputEvents = () => {
  const inputs = [nameInput, emailInput, messageInput];

  inputs.forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      input.classList.remove('invalid');
      const errorSpan = document.querySelector(`#${input.id}Error`);
      if (errorSpan) {
        errorSpan.textContent = '';
        errorSpan.classList.remove('show');
      }
      updateCharCounters();
    });
  });

  updateCharCounters();
};

/** Contact Form 제출 처리 */
export const initContactForm = () => {
  if (!contactForm) return;

  initFormInputEvents();

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    resetFormErrors();

    let isValid = true;

    // 1. 이름 검증
    const nameVal = nameInput.value.trim();
    if (!nameVal) {
      showError(nameInput, nameError, '이름을 입력해주세요.');
      isValid = false;
    } else if (nameInput.value.length > MAX_LENGTHS.name) {
      showError(nameInput, nameError, `이름은 최대 ${MAX_LENGTHS.name}자까지 입력 가능합니다.`);
      isValid = false;
    }

    // 2. 이메일 검증
    const emailValue = emailInput.value.trim();
    if (!emailValue) {
      showError(emailInput, emailError, '이메일을 입력해주세요.');
      isValid = false;
    } else if (emailInput.value.length > MAX_LENGTHS.email) {
      showError(emailInput, emailError, `이메일은 최대 ${MAX_LENGTHS.email}자까지 입력 가능합니다.`);
      isValid = false;
    } else if (!EMAIL_REGEX.test(emailValue)) {
      showError(emailInput, emailError, '올바른 이메일 형식이 아닙니다.');
      isValid = false;
    }

    // 3. 메시지 검증
    const msgVal = messageInput.value.trim();
    if (!msgVal) {
      showError(messageInput, messageError, '메시지를 입력해주세요.');
      isValid = false;
    } else if (messageInput.value.length > MAX_LENGTHS.message) {
      showError(messageInput, messageError, `메시지는 최대 ${MAX_LENGTHS.message}자까지 입력 가능합니다.`);
      isValid = false;
    }

    // 4. 검증 통과 시 전송
    if (!isValid) return;

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : '보내기';

    try {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = '전송 중...';
      }

      const formData = new FormData(contactForm);
      const response = await fetch(contactForm.action, {
        method: contactForm.method || 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        if (successMessage) successMessage.classList.add('show');
        contactForm.reset();
        updateCharCounters();
      } else {
        const data = await response.json();
        if (data && data.errors) {
          alert(data.errors.map((err) => err.message).join(', '));
        } else {
          alert('메일 전송 도중 오류가 발생했습니다.');
        }
      }
    } catch (error) {
      console.error('Form Submit Error:', error);
      alert('네트워크 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    }
  });
};
