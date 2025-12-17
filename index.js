// Object banane ka structure.
// constructor se value set hoti h.

class Student {
    constructor(name, course) {
        this.name = name;
        this.course = course;
    }
    show() {
        console.log(this.name, this.course)
    }
}

let s1 = new Student("Priya", "Django");
s1.show()
// HTML output
document.getElementById("demo").innerHTML =
    "Name is = " + s1.name + "<br>" +
    "Course Name is = " + s1.course;