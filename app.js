document.getElementById('idForm').addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent form from refreshing

    // Get input values
    const fullName = document.getElementById('fullName').value;
    const fatherName = document.getElementById('fatherName').value;
    const course = document.getElementById('course').value;
    const contact = document.getElementById('contactNo').value;
    const photo = document.getElementById('pic').files[0];

    // Check if all fields are filled
    if (!fullName || !fatherName || !course || !contact || !photo) {
        Swal.fire({
            icon: 'warning',
            title: 'Oops...',
            text: 'Please fill all the fields and upload your profile picture!',
        });
        return; // Stop execution if any field is empty
    }

    // Show loading spinner while processing
    Swal.fire({
        title: 'Generating ID Card...',
        text: 'Please wait a moment.',
        allowOutsideClick: false, // Disable clicking outside the alert
        didOpen: () => {
            Swal.showLoading();
        }
    });

    // Simulate delay (for the sake of showing loading effect)
    setTimeout(function () {
        // Update ID Card with input values
        document.getElementById('displayFullName').textContent = fullName;
        document.getElementById('displayFatherName').textContent = fatherName;
        document.getElementById('displayCourse').textContent = course;
        document.getElementById('displayContact').textContent = contact;

        // Show photo if uploaded
        if (photo) {
            const reader = new FileReader();
            reader.onload = function (event) {
                document.getElementById('idPhoto').src = event.target.result;
            };
            reader.readAsDataURL(photo);
        }

        // Show the ID card
        document.getElementById('idCard').style.display = 'block';

        // Close loading alert after generating the ID card
        Swal.close();
    }, 2000); // Simulate a 2-second delay to show the loading spinner
});
