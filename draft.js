var ballot = Math.floor(Math.random() * 366) + 1;
var characters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];
function enter() {
    var firstName = document.getElementById("firstNameBox").value;
    var lastName = document.getElementById("lastNameBox").value;
    var birthMonth = document.getElementById("birthmonth").value;
    var birthDay = document.getElementById("birthday").value;
    console.log(firstName);
    console.log(lastName);
    console.log(birthMonth);
    console.log(birthDay);
    
    var isDrafted = false;
    if (ballot <= 165) {
        isDrafted = true;
    }
    if (isDrafted) {
        document.getElementById("statusUpdate1").innerHTML = "Your drafting status: drafted";
        var idNumber = "1969-" + ballot;
        var fN = ""
        var tfirstName = firstName.toLowerCase();
        for (var i = 0; i < tfirstName.length; i++) {
            console.log(tfirstName[i]);
            fN += (characters.indexOf("" + tfirstName[i])+1);
            fN += "-";
        }
        fN += (characters.indexOf("" + lastName.toLowerCase()[0])+1)
        idNumber += "-";
        idNumber += fN;
        document.getElementById("statusUpdate2").innerHTML = "Your ID Number: " + idNumber;
        document.getElementById("statusUpdate3").innerHTML = "Military Base to Report To: Chanute AFB, IL";
        document.getElementById("statusUpdate4").innerHTML = "Date to report by: July 15, 1969";
        document.getElementById("statusUpdate5").innerHTML = "Your reporting officer: Lt Col Joe M Jackson";
        document.getElementById("statusstuff").style.display = "block";
        document.getElementById("disp2").style.display = "block";
        document.getElementById("def").style.display = "block";
        document.getElementById("def").innerHTML = "What this means: You have been selected for induction. This means you may be ordered to report for a medical exam and processing. Local boards will send you official instructions. Report to your listed military office for further instructions. Bring identification and registration papers. Await your official induction notice by mail.";
    } else {
        document.getElementById("statusUpdate1").innerHTML = "Your drafting status: not drafted";
        document.getElementById("def").style.display = "block";
        document.getElementById("def").innerHTML = "Your number was not within the range called this year. You will not be inducted at this time, though you remain eligible in future lotteries. Keep your draft card updated. Watch for future draft calls";
    }
}

