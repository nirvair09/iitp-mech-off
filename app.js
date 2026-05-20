
// FOR THE FOOTER SECTION START HERE

document.addEventListener("DOMContentLoaded", function() {
    const visitorCountElement = document.getElementById("visitor-count");
    let visitCount = localStorage.getItem("visitCount");

    if (visitCount) {
        visitCount = parseInt(visitCount) + 1;
    } else {
        visitCount = 1;
    }

    localStorage.setItem("visitCount", visitCount);
    visitorCountElement.textContent = visitCount.toString().padStart(6, '0');
});


//      FOR THE ACADEMIC PROGRAM START HERE

document.addEventListener("DOMContentLoaded", function () {
    var contents = document.querySelectorAll(".academic");
    var buttons = document.querySelectorAll(".btn-box button");

    function hideAllContents() {
      contents.forEach(function (content) {
        content.style.display = "none";
        content.style.transitionDelay = "0s";
      });
      buttons.forEach(function (button) {
        button.style.color = "#000";
      });
    }

    function showContent(index) {
      hideAllContents();
      contents[index].style.display = "block";
      contents[index].style.transitionDelay = "0.3s";
      buttons[index].style.color = "#ff7846";
    }

    buttons.forEach(function (button, index) {
      button.addEventListener("click", function () {
        showContent(index);
      });
    });

    // Initialize by showing the first content
    showContent(0);
  });


  
  //FOR PG STUDENTS START HERE


  function showBatch(batchId, button) {
    var contents = document.getElementsByClassName('batch-content');
    for (var i = 0; i < contents.length; i++) {
        contents[i].style.display = 'none';
    }
    document.getElementById(batchId).style.display = 'block';

    var buttons = document.getElementsByClassName('tab-button');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
    }
    button.classList.add('active');
}

// Show the first batch by default
document.getElementById('batch2023').style.display = 'block';
document.querySelector('.tab-button').classList.add('active');