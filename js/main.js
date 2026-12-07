// بيانات المحطات: نستخدم المعلومة الموجودة في المحتوى المرسل فقط.
const milestones = [
  {
    number: "01",
    period: "البداية والنشأة",
    title: "أسرة متوسطة الحال",
    description: "نشأ أحمد طارق في أسرة متوسطة الحال."
  }
];

// نختار القائمة التي ستظهر فيها المحطات.
const journeyList = document.querySelector("#journey-list");

// ننشئ عناصر HTML من البيانات الموجودة في Array.
function renderMilestones(items) {
  journeyList.textContent = "";

  items.forEach(function (item) {
    const listItem = document.createElement("li");
    const number = document.createElement("p");
    const period = document.createElement("p");
    const title = document.createElement("h3");
    const description = document.createElement("p");

    number.textContent = item.number;
    period.textContent = item.period;
    title.textContent = item.title;
    description.textContent = item.description;

    number.classList.add("card-number");
    period.classList.add("journey-period");
    description.classList.add("journey-description");

    listItem.appendChild(number);
    listItem.appendChild(period);
    listItem.appendChild(title);
    listItem.appendChild(description);
    journeyList.appendChild(listItem);
  });
}

renderMilestones(milestones);

// إظهار وإخفاء النص الإضافي عند الضغط على الزر.
const detailsButton = document.querySelector("#details-button");
const detailsText = document.querySelector("#details-text");

detailsButton.addEventListener("click", function () {
  const isHidden = detailsText.classList.toggle("is-hidden");

  if (isHidden) {
    detailsButton.textContent = "اعرف تفاصيل المعلومة";
  } else {
    detailsButton.textContent = "إخفاء التفاصيل";
  }
});

// عناصر النموذج ورسائل التحقق.
const storyForm = document.querySelector("#story-form");
const nameInput = document.querySelector("#visitor-name");
const emailInput = document.querySelector("#visitor-email");
const topicInput = document.querySelector("#favorite-topic");
const messageInput = document.querySelector("#visitor-message");

const nameError = document.querySelector("#visitor-name-error");
const emailError = document.querySelector("#visitor-email-error");
const topicError = document.querySelector("#favorite-topic-error");
const messageError = document.querySelector("#visitor-message-error");
const formStatus = document.querySelector("#form-status");

function showError(input, errorElement, message) {
  input.classList.add("is-invalid");
  errorElement.textContent = message;
}

function clearError(input, errorElement) {
  input.classList.remove("is-invalid");
  errorElement.textContent = "";
}

function validateName() {
  const name = nameInput.value.trim();

  if (name.length < 3) {
    showError(nameInput, nameError, "اكتب اسمًا من 3 حروف على الأقل.");
    return false;
  }

  clearError(nameInput, nameError);
  return true;
}

function validateEmail() {
  const email = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    showError(emailInput, emailError, "اكتب بريدًا إلكترونيًا صحيحًا.");
    return false;
  }

  clearError(emailInput, emailError);
  return true;
}

function validateTopic() {
  if (topicInput.value === "") {
    showError(topicInput, topicError, "اختار الجزء اللي بتتكلم عنه.");
    return false;
  }

  clearError(topicInput, topicError);
  return true;
}

function validateMessage() {
  const message = messageInput.value.trim();

  if (message.length < 10) {
    showError(messageInput, messageError, "اكتب رأيك في 10 حروف على الأقل.");
    return false;
  }

  clearError(messageInput, messageError);
  return true;
}

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
topicInput.addEventListener("change", validateTopic);
messageInput.addEventListener("input", validateMessage);

storyForm.addEventListener("submit", function (event) {
  event.preventDefault();
  formStatus.textContent = "";

  const nameIsValid = validateName();
  const emailIsValid = validateEmail();
  const topicIsValid = validateTopic();
  const messageIsValid = validateMessage();

  if (nameIsValid && emailIsValid && topicIsValid && messageIsValid) {
    formStatus.textContent = "تم التحقق من البيانات بنجاح. النموذج تجريبي ولا يرسل البيانات.";
    storyForm.reset();

    clearError(nameInput, nameError);
    clearError(emailInput, emailError);
    clearError(topicInput, topicError);
    clearError(messageInput, messageError);
  }
});


// API: نحصل على اقتباس عشوائي ونعرضه في الصفحة.
const quoteElement = document.querySelector("#api-quote");
const authorElement = document.querySelector("#api-author");
const apiStatus = document.querySelector("#api-status");
const loadQuoteButton = document.querySelector("#load-quote");
const quotesApiUrl = "https://dummyjson.com/quotes/random";

async function loadRandomQuote() {
  loadQuoteButton.disabled = true;
  apiStatus.textContent = "جارٍ تحميل البيانات...";

  try {
    const response = await fetch(quotesApiUrl);

    if (!response.ok) {
      throw new Error("API response was not successful");
    }

    const quoteData = await response.json();
    quoteElement.textContent = "“" + quoteData.quote + "”";
    authorElement.textContent = "— " + quoteData.author;
    apiStatus.textContent = "تم تحميل الاقتباس بنجاح.";
  } catch (error) {
    quoteElement.textContent = "تعذر تحميل الاقتباس حاليًا.";
    authorElement.textContent = "";
    apiStatus.textContent = "راجع اتصال الإنترنت وحاول مرة أخرى.";
    console.log("API Error:", error);
  } finally {
    loadQuoteButton.disabled = false;
  }
}

loadQuoteButton.addEventListener("click", loadRandomQuote);
loadRandomQuote();
