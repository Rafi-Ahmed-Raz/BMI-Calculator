document.getElementById('calculateBtn').addEventListener('click', function () {
  const weight = Number(document.getElementById('weight').value);
  const height = Number(document.getElementById('height').value);
  const resultBox = document.getElementById('resultBox');

  // Validation
  if (!weight || weight < 1 || weight > 100) {
    resultBox.textContent = "Please enter a valid weight (1-100 kg).";
    resultBox.style.color = "#d9534f";
    return;
  }
  if (!height || height < 50) {
    resultBox.textContent = "Please enter a valid height in centimeters (min 50 cm).";
    resultBox.style.color = "#d9534f";
    return;
  }
  // Calculate BMI
  const m = height / 100;
  const bmi = weight / (m * m);

  // Determine BMI category & color
  let category = '';
  let color = '';
  if (bmi < 18.5) {
    category = 'Underweight';
    color = '#2d9cdb';
  } else if (bmi >= 18.5 && bmi < 25) {
    category = 'Normal Weight';
    color = '#22b573';
  } else if (bmi >= 25 && bmi < 30) {
    category = 'Overweight';
    color = '#f0ad4e';
  } else if (bmi >= 30) {
    category = 'Obesity';
    color = '#d9534f';
  }

  resultBox.innerHTML = `
    Your BMI is <strong>${bmi.toFixed(1)}</strong>.<br/>
    Category: <span style="color:${color}"><strong>${category}</strong></span>
  `;
  resultBox.style.color = "#333";
});
