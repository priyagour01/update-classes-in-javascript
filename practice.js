class Student1 {
    constructor (name, course, age) {
        this.name = name;
        this.course = course;
        this.age =age;
    }

    show1() {
        console.log(this.name, this.course, this.age)
    }
}

let s2 = new Student1 ("Sonu", "Python", 25)
s2.show1()
document.getElementById('result').innerHTML = 
"Name is = " + s2.name + "<br>" +
"Course is = " + s2.course + "<br>" +
"Age is = " + s2.age ;