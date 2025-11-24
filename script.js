function validateForm() {
            let username = document.getElementById("username").value.trim();
            let password = document.getElementById("password").value;
            let errorBox = document.getElementById("errorMsg");

            let errors = [];

            
            if (username === "") {
                errors.push("• Username cannot be empty.");
                alert("Username cannot be empty.");
            }

        
            let letterCheck = /[A-Za-z]/;
            let symbolCheck = /[^A-Za-z0-9]/;

            if (password.length < 8) {
                errors.push("• Password must be at least 8 characters long.");
            }

            if (!letterCheck.test(password)) {
                errors.push("• Password must contain at least one letter.");
            }

            if (!symbolCheck.test(password)) {
                errors.push("• Password must contain at least one symbol.");
            }

            
            if (errors.length > 0) {
                errorBox.innerHTML = errors.join("<br>");
                return; // Stop here if errors exist
            }

            
            errorBox.innerHTML = "";

            
            alert("Login successful!");
        }