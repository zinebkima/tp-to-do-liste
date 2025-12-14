var nameInput = document.getElementById("name");
  var qtyInput = document.getElementById("qty");
  var addBtn = document.getElementById("addBtn");
  var list = document.getElementById("list");
  var empty = document.getElementById("vide");
  var totalSpan = document.getElementById("total");

  function updateTotal() {
    var items = list.getElementsByTagName("li");
    var sum = 0;

    for (var i = 0; i < items.length; i++) {
      var qSpan = items[i].querySelector(".q");  
      sum += Number(qSpan.textContent);
    }

    totalSpan.textContent = sum;

    if (items.length === 0) {
      vide.style.display = "block";
    } else {
      vide.style.display = "none";
    }
  }

  addBtn.addEventListener("click", function () {
    var name = nameInput.value;
    var qty = Number(qtyInput.value);

    if (name === "") {
      alert("Nom obligatoire");
      return;
    }

    var li = document.createElement("li");

    var txt = document.createElement("span");
    txt.textContent = name + " : ";

    var qSpan = document.createElement("span");
    qSpan.className = "q";
    qSpan.textContent = qty;

    var plus = document.createElement("button");
    plus.textContent = "+";
    plus.addEventListener("click", function () {
      qSpan.textContent = Number(qSpan.textContent) + 1;
      updateTotal();
    });

    var moins = document.createElement("button");
    moins.textContent = "-";
    moins.addEventListener("click", function () {
      var q = Number(qSpan.textContent);
      if (q > 1) {
        qSpan.textContent = q - 1;
      }
      updateTotal();
    });

    
    var del = document.createElement("button");
    del.textContent = "Supprimer";
    del.addEventListener("click", function () {
      li.remove();
      updateTotal();
    });

    li.appendChild(txt);
    li.appendChild(qSpan);
    li.appendChild(plus);
    li.appendChild(moins);
    li.appendChild(del);

    list.appendChild(li);

    nameInput.value = "";
    qtyInput.value = 1;

    updateTotal();
  });

  updateTotal();
