let prompt = require('prompt-sync')()


class RailwayTicket {
    constructor() {
        this.name = prompt("enter the name ")
        this.coach = prompt("enter the coach type ")
        this.mob_no = Number(prompt("enter the mobile number "))
        this.amt =Number( prompt("enter the amount "))
        this.total_amt = Number(this.amt)
    }

    updarte(){
        if(this.coach=="First_AC"){
            this.total_amt = this.amt+700
        }
        else if(this.coach=="Secound_AC"){
            this.total_amt = this.amt+500
        }
        else if(this.coach=="Third_AC"){
            this.total_amt = this.amt+250
        }
       
    }
    display(){
        console.log("name : " + this.name);
        console.log("coach :" + this.coach);
        console.log("Mobile number : "+ + this.mob_no);
        console.log("Total amount : "+ this.total_amt);
        
        
        
        
    }
}

let user1 = new RailwayTicket()
user1.updarte()
user1.display()