function calculate() {
  const atta = parseFloat(document.getElementById("atta").value);
  const standard = parseFloat(document.getElementById("standard").value);
  const hopper = parseFloat(document.getElementById("hopper").value);
  const ratio = document.getElementById("ratio").value.split(":");

  if (!atta || !standard || !hopper || ratio.length !== 2) {
    alert("Please enter all values correctly");
    return;
  }

  const premixPart = parseFloat(ratio[0]);
  const dilutorPart = parseFloat(ratio[1]);

  // Premix required (kg/hr)
  // Atta (kg/hr) → MT/hr → premix kg/hr
  const premixKgHr = (atta / 1000) * (standard / 1000);

  // Diluted premix output (kg/hr)
  const dilutionFactor = (premixPart + dilutorPart) / premixPart;
  const dilutedKgHr = premixKgHr * dilutionFactor;

  // Output in g/min — shown to 2 decimal places
  const outputGmMin = (dilutedKgHr * 1000) / 60;

  // Hopper emptying time (based on diluted premix)
  const totalHours = hopper / dilutedKgHr;
  const hh = Math.floor(totalHours);
  const mm = Math.round((totalHours - hh) * 60);

  document.getElementById("required").innerText = premixKgHr.toFixed(3);
  document.getElementById("output").innerText = outputGmMin.toFixed(2);
  document.getElementById("time").innerText = hh + " hr " + (mm < 10 ? "0" + mm : mm) + " min";
}
