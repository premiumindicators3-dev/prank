document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector(".result-form");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // Prevent default form submit

        const rollNo = document.getElementById("rollNo").value.trim();
        const examType = document.getElementById("examType").value;

        // Validation
        if (rollNo === "") {
            alert("Please enter Hallticket Number");
            return;
        }

        if (examType === "") {
            alert("Please select Exam Type");
            return;
        }

        // If valid → open new page
        window.location.href = "result.html";
    });

});