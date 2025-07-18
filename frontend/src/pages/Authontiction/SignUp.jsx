import React, { useState } from "react";
import styled from "styled-components";
import logo from "../../assets/logo.png";

const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRobotChecked, setIsRobotChecked] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const generateUsername = (name) => {
    return name.toLowerCase().replace(/\s+/g, "") + Math.floor(Math.random() * 1000);
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name || !email || !password) {
      setError("All fields are required.");
      return;
    }

    if (!isRobotChecked) {
      setError("Please verify that you are not a robot.");
      return;
    }

    const username = generateUsername(name);

    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, username }), // ✅ Include username
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed.");
      }

      setSuccess("Signup successful! Please log in.");
      setName("");
      setEmail("");
      setPassword("");
      setIsRobotChecked(false);
    } catch (error) {
      console.error("Signup Error:", error);
      setError(error.message);
    }
  };

  return (
    <Container>
      <LogoContainer>
        <Logo src={logo} alt="Bluestock Logo" />
        <BrandName>BLUESTOCK</BrandName>
      </LogoContainer>
      <Title>Create an account</Title>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      {success && <SuccessMessage>{success}</SuccessMessage>}

      <Form onSubmit={handleSignUp}>
        <Label>Name</Label>
        <Input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" />

        <Label>Email Address</Label>
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="hello@bluestock.in" />

        <Label>Password</Label>
        <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />

        <ReCAPTCHA>
          <Checkbox type="checkbox" checked={isRobotChecked} onChange={() => setIsRobotChecked(!isRobotChecked)} />
          I'm not a robot
        </ReCAPTCHA>

        <SignUpButton type="submit">Sign up</SignUpButton>
      </Form>
    </Container>
  );
};

export default SignUp;

// Styled Components
const Container = styled.div`
  max-width: 400px;
  margin: auto;
  text-align: center;
  padding: 100px 20px;
`;

const Logo = styled.img`
  width: 80px; /* Adjusted size */
`;

const BrandName = styled.h1`
  font-size: 28px;
  font-weight: bold;
  color: #001f3f; /* Dark blue to match navbar */
  margin: 0;
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
  gap: 10px;
`;

const Title = styled.h2`
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #333;
`;

const Form = styled.form`
  background: #fff;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
`;

const Label = styled.label`
  display: block;
  text-align: left;
  font-size: 14px;
  font-weight: bold;
  margin-top: 15px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  margin-top: 5px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 14px;
`;

const Checkbox = styled.input`
  margin-right: 5px;
`;

const ReCAPTCHA = styled.div`
  display: flex;
  align-items: center;
  margin-top: 15px;
`;

const SignUpButton = styled.button`
  width: 100%;
  padding: 12px;
  background: #6a5acd;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  font-weight: bold;
  margin-top: 15px;
  cursor: pointer;

  &:hover {
    background: #5a4abf;
  }
`;

const ErrorMessage = styled.p`
  color: red;
  font-size: 14px;
  margin-top: 10px;
`;

const SuccessMessage = styled.p`
  color: green;
  font-size: 14px;
  margin-top: 10px;
`;
