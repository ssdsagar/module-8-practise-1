"use client"
 
import { authClient } from "@/lib/auth-client";
 import {Check} from "@gravity-ui/icons";
import {Button, Description, FieldError, Form, Input, Label, TextField} from "@heroui/react";


const SignUpPage = () => {
     const onSubmit = async(e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const userData = Object.fromEntries(formData.entries());
    console.log("Form submitted with",userData);

    const {data,error} = await authClient.signUp.email({
        name:userData.name,
        email:userData.email,
        password:userData.password
    })

    console.log("sign up response", {data,error})
    }
    return (
        <div>
            <h2>Please sign up</h2>
               <form className="flex w-96 flex-col gap-4" onSubmit={onSubmit}>

                 <TextField>
        <Label className="text-sm font-medium">Name</Label>
        <Input className="rounded-full border-border/60" placeholder="Enter your name" name="name" />
        <FieldError className="text-xs" />
      </TextField>


      <TextField
        isRequired
        name="email"
        type="email"
        validate={(value) => {
          if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
            return "Please enter a valid email address";
          }
          return null;
        }}
      >
        <Label>Email</Label>
        <Input placeholder="john@example.com" name="email"/>
        <FieldError />
      </TextField>
      <TextField
        isRequired
        minLength={8}
        name="password"
        type="password"
        validate={(value) => {
          if (value.length < 8) {
            return "Password must be at least 8 characters";
          }
          if (!/[A-Z]/.test(value)) {
            return "Password must contain at least one uppercase letter";
          }
          if (!/[0-9]/.test(value)) {
            return "Password must contain at least one number";
          }
          return null;
        }}
      >
        <Label>Password</Label>
        <Input placeholder="Enter your password" name="password" />
        <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
        <FieldError />
      </TextField>
      <div className="flex gap-2">
        <Button type="submit">
          <Check />
          Submit
        </Button>
        <Button type="reset" variant="secondary">
          Reset
        </Button>
      </div>
    </form>
        </div>
    );
};

export default SignUpPage;