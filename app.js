// Budget Calculator jQuery Implementation
$(document).ready(function() {
    
    // Initialize calculator
    initializeCalculator();
    
    // Event handler for "Evaluate My Money" button
    $("#evaluateBtn").on('click', function() {
        evaluateMyMoney();
    });
    
    // Real-time calculation when inputs change
    $("#totalAmount, .percentage-input").on('input change', function() {
        // Remove the real-time calculation to avoid conflicts
        // Only calculate when button is clicked as per requirements
    });
    
    // Enter key support for all input fields
    $("input").on('keypress', function(event) {
        if (event.which === 13) { // Enter key
            event.preventDefault();
            evaluateMyMoney();
        }
    });
    
    // Initialize calculator with default calculations
    function initializeCalculator() {
        // Set default values if not already set
        if (!$("#totalAmount").val()) {
            $("#totalAmount").val("15000");
        }
        if (!$("#roomRent").val()) {
            $("#roomRent").val("35");
        }
        if (!$("#accessories").val()) {
            $("#accessories").val("15");
        }
        if (!$("#emergency").val()) {
            $("#emergency").val("20");
        }
        if (!$("#saving").val()) {
            $("#saving").val("30");
        }
        
        // Calculate with default values on load
        calculateAndDisplayResults();
        $("#totalAmount").focus();
    }
    
    // Main evaluation function
    function evaluateMyMoney() {
        // Get input values using jQuery val()
        var totalAmount = parseFloat($("#totalAmount").val());
        var roomRentPercent = parseFloat($("#roomRent").val());
        var accessoriesPercent = parseFloat($("#accessories").val());
        var emergencyPercent = parseFloat($("#emergency").val());
        var savingPercent = parseFloat($("#saving").val());
        
        // Clear previous errors
        clearAllErrors();
        
        // Validation: Check if amount field is filled and valid
        if (isNaN(totalAmount) || totalAmount <= 0) {
            alert("Error: Please enter a valid amount that you want to manage.");
            return;
        }
        
        // Validation: Check if all percentage fields are filled and valid
        if (isNaN(roomRentPercent) || roomRentPercent < 0) {
            alert("Error: Room Rent percentage must be a valid number.");
            return;
        }
        
        if (isNaN(accessoriesPercent) || accessoriesPercent < 0) {
            alert("Error: Accessories percentage must be a valid number.");
            return;
        }
        
        if (isNaN(emergencyPercent) || emergencyPercent < 0) {
            alert("Error: Emergency percentage must be a valid number.");
            return;
        }
        
        if (isNaN(savingPercent) || savingPercent < 0) {
            alert("Error: Saving percentage must be a valid number.");
            return;
        }
        
        // Validation: Check if percentages sum to exactly 100%
        var percentageSum = roomRentPercent + accessoriesPercent + emergencyPercent + savingPercent;
        
        if (Math.abs(percentageSum - 100) > 0.01) { // Allow small floating point differences
            alert("Error: The sum of all percentages must equal exactly 100%. Current sum is " + percentageSum.toFixed(2) + "%");
            return;
        }
        
        // All validations passed, calculate and display results
        calculateAndDisplayResults();
    }
    
    // Calculate amounts and display results
    function calculateAndDisplayResults() {
        // Get values
        var totalAmount = parseFloat($("#totalAmount").val());
        var roomRentPercent = parseFloat($("#roomRent").val());
        var accessoriesPercent = parseFloat($("#accessories").val());
        var emergencyPercent = parseFloat($("#emergency").val());
        var savingPercent = parseFloat($("#saving").val());
        
        // Skip calculation if any value is invalid
        if (isNaN(totalAmount) || isNaN(roomRentPercent) || isNaN(accessoriesPercent) || 
            isNaN(emergencyPercent) || isNaN(savingPercent)) {
            return;
        }
        
        // Calculate amounts based on: (Total Amount × Percentage) / 100
        var roomRentAmount = (totalAmount * roomRentPercent) / 100;
        var accessoriesAmount = (totalAmount * accessoriesPercent) / 100;
        var emergencyAmount = (totalAmount * emergencyPercent) / 100;
        var savingAmount = (totalAmount * savingPercent) / 100;
        
        // Display results in formatted currency using jQuery html()
        $("#roomRentResult").html(formatCurrency(roomRentAmount));
        $("#accessoriesResult").html(formatCurrency(accessoriesAmount));
        $("#emergencyResult").html(formatCurrency(emergencyAmount));
        $("#savingResult").html(formatCurrency(savingAmount));
        
        // Add visual feedback animation
        $(".result-box").addClass('result-updated');
        setTimeout(function() {
            $(".result-box").removeClass('result-updated');
        }, 500);
    }
    
    // Format currency to Rs.XXXX.XX format
    function formatCurrency(amount) {
        if (isNaN(amount)) {
            return "Rs.0.00";
        }
        return "Rs." + amount.toFixed(2);
    }
    
    // Clear all errors
    function clearAllErrors() {
        $('input').removeClass('input-error');
        $('.error-message').remove();
    }
    
    // Button loading state during calculation
    $("#evaluateBtn").on('click', function() {
        var button = $(this);
        var originalText = button.text();
        button.prop('disabled', true).text('Calculating...');
        
        setTimeout(function() {
            button.prop('disabled', false).text(originalText);
        }, 300);
    });
    
});