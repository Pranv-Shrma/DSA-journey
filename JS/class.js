class User{
    #id = 123 // this is a private value and cant be changed from outside
    static new_id = 1  // make this staic to as its to work on objects

    constructor(name,role,isAdmin){
        this.name = name
        this.role = role
        this.isAdmin = isAdmin
        this.new_id = User.new_id++ // Assign a unique ID to each child
        
        // the this keyword is used to set the instance 
        // variables with the values of the passed parameters.
    }
    displayInfo(){
        if (this.role == "Admin"){
            console.log(`${this.name} is an ${this.role}`)
        }
        else{
            console.log(`${this.name} is a ${this.role}`)
        }    
    }
    static orderIn(a){
        return  a.role 
        // A static property is a property that belongs to the 
        // class itself rather than being tied to any instance of the class.
    }

}
class Department extends User{
    constructor(name,role,isAdmin){
        super(name,role,isAdmin)
    }
}


const User1 = new User("Pranav", "Admin",true)
const User2 = new User("Mamta","Teacher",false)
const User3 = new Department("Ajay","Manager",false)

console.log(User1)
console.log(User2)
console.log(User3)
console.log(User.orderIn(User1))
User1.displayInfo()
User2.displayInfo()
User3.displayInfo()

