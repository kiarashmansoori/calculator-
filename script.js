function clicl(value) {
  document.getElementById("result").value += value;
}
function mosavi() {
  document.getElementById("result").value = eval(
    document.getElementById("result").value
  );
}

function reset() {
  document.getElementById("result").value = "";
}

function mathCalculator(mathfun) {
  let ll = document.getElementById("result").value;
  document.getElementById("result").value = Math[mathfun](ll);
}
