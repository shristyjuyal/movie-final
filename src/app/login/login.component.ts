import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.css"]
})
export class LoginComponent {

  email = "";
  password = "";

  constructor(private router: Router){}

  login(){
    if(this.email=="admin@gmail.com" && this.password=="123"){
      localStorage.setItem("logged","true");
      this.router.navigate(['/dashboard']);
    } else {
      alert("Invalid Credentials ❌\nUse:\nEmail: admin@gmail.com\nPassword: 123");
    }
  }
}




