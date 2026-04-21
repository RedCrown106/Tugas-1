  var current = "0";
  var firstNum = "";
  var operator = "";
  var waitNext = false;

  function updateDisplay() {
    var exprEl = document.getElementById("expr");
    var resultEl = document.getElementById("result");
    resultEl.textContent = current;
    if (operator && firstNum !== "") {
      var opSymbol = operator === "*" ? "×" : operator === "/" ? "÷" : operator;
      exprEl.textContent = firstNum + " " + opSymbol;
    } else {
      exprEl.textContent = "";
    }
  }

  function inputNum(n) {
    if (waitNext) {
      current = n;
      waitNext = false;
    } else {
      if (current === "0") {
        current = n;
      } else {
        if (current.length < 12) {
          current = current + n;
        }
      }
    }
    updateDisplay();
  }

  function inputDot() {
    if (waitNext) {
      current = "0.";
      waitNext = false;
      updateDisplay();
      return;
    }
    var hasDot = false;
    var i = 0;
    while (i < current.length) {
      if (current[i] === ".") {
        hasDot = true;
      }
      i = i + 1;
    }
    if (!hasDot) {
      current = current + ".";
      updateDisplay();
    }
  }

  function inputOp(op) {
    if (operator !== "" && !waitNext) {
      calculate();
    }
    firstNum = current;
    operator = op;
    waitNext = true;
    updateDisplay();
  }

  function calculate() {
    if (operator === "" || firstNum === "") return;
    var a = parseFloat(firstNum);
    var b = parseFloat(current);
    var res = 0;
    if (operator === "+") res = a + b;
    if (operator === "-") res = a - b;
    if (operator === "*") res = a * b;
    if (operator === "/") {
      if (b === 0) {
        current = "Error";
        operator = "";
        firstNum = "";
        document.getElementById("result").textContent = "Error";
        document.getElementById("expr").textContent = "";
        return;
      }
      res = a / b;
    }
    var strRes = "" + res;
    if (strRes.indexOf(".") !== -1) {
      var parts = strRes.split(".");
      if (parts[1].length > 8) {
        strRes = res.toFixed(8).replace(/\.?0+$/, "");
      }
    }
    current = strRes;
    operator = "";
    firstNum = "";
    waitNext = true;
    updateDisplay();
  }

  function clearAll() {
    current = "0";
    firstNum = "";
    operator = "";
    waitNext = false;
    updateDisplay();
  }

  function del() {
    if (waitNext) return;
    if (current.length === 1 || (current.length === 2 && current[0] === "-")) {
      current = "0";
    } else {
      current = current.slice(0, current.length - 1);
    }
    updateDisplay();
  }

