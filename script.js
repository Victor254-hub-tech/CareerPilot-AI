function recommendCareer() {
    const name = document.getElementById("name").value || "Student";
    const interest = document.getElementById("interest").value;

    let career = "";

    switch (interest) {
        case "Technology":
            career = "Software Developer";
            break;
        case "Business":
            career = "Business Analyst";
            break;
        case "Health":
            career = "Medical Laboratory Technologist";
            break;
        case "Education":
            career = "Teacher";
            break;
        case "Engineering":
            career = "Civil Engineer";
            break;
        case "Agriculture":
            career = "Agricultural Officer";
            break;
        case "Creative Arts":
            career = "Graphic Designer";
            break;
        default:
            career = "Professional";
    }

    document.getElementById("result").innerHTML =
        "<h3>Hello " + name + "!</h3>" +
        "<p><strong>Recommended Career:</strong> " + career + "</p>" +
        "<p>Keep learning and building your skills to achieve your career goals.</p>";
}
