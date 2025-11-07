function calculateBMI() {
  const h = parseFloat(document.getElementById("height").value);
  const w = parseFloat(document.getElementById("weight").value);

  if (!h || !w) {
    document.getElementById("result").innerText = "Enter valid height & weight";
    return;
  }

  const bmi = (w / ((h / 100) ** 2)).toFixed(1);
  let category;
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal";
  else if (bmi < 30) category = "Overweight";
  else category = "Obese";

  document.getElementById("result").innerText = `BMI: ${bmi} (${category})`;
}

function resetBMI() {
  document.getElementById("height").value = "";
  document.getElementById("weight").value = "";
  document.getElementById("result").innerText = "";
}
