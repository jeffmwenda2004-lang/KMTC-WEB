<?php 
$page_title = 'KMTC - Application';
$main_content = '
<section class="section">
    <h2>Application Process</h2>
    <p>To apply to KMTC, follow these simple steps:</p>
    <div class="steps">
        <div class="step">
            <div class="step-number">1</div>
            <h3>Choose a Course</h3>
            <p>Review our courses and select the one that suits your interests.</p>
        </div>
        <div class="step">
            <div class="step-number">2</div>
            <h3>Check Requirements</h3>
            <p>Ensure you meet the admission requirements for your chosen course.</p>
        </div>
        <div class="step">
            <div class="step-number">3</div>
            <h3>Apply Online</h3>
            <p>Fill out the application form below and submit required documents.</p>
        </div>
        <div class="step">
            <div class="step-number">4</div>
            <h3>Confirmation</h3>
            <p>Wait for confirmation and further instructions from our admissions office.</p>
        </div>
    </div>
</section>
<section class="section">
    <h2>Online Application Form</h2>
    <form action="process_application.php" method="post" enctype="multipart/form-data">
        <label for="name">Full Name:</label>
        <input type="text" id="name" name="name" required>

        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required>

        <label for="phone">Phone Number:</label>
        <input type="tel" id="phone" name="phone" required>

        <label for="course">Preferred Course:</label>
        <select id="course" name="course" required>
            <option value="">Select a course</option>
            <option value="medical-lab">Medical Laboratory Technology</option>
            <option value="nursing">Nursing</option>
            <option value="pharmacy">Pharmacy</option>
            <option value="radiography">Radiography</option>
            <option value="clinical-medicine">Clinical Medicine</option>
            <option value="public-health">Public Health</option>
        </select>

        <label for="kcse">KCSE Mean Grade:</label>
        <input type="number" id="kcse" name="kcse" min="C-" max="A+" step="0.1" required>

        <label for="documents">Upload Documents (PDF/JPG):</label>
        <input type="file" id="documents" name="documents[]" multiple accept=".pdf,.jpg,.jpeg,.png" required>

        <label for="message">Additional Information:</label>
        <textarea id="message" name="message" rows="4"></textarea>

        <button type="submit">Submit Application</button>
    </form>
</section>';
include 'includes/header.php';
include 'includes/footer.php';
?>

